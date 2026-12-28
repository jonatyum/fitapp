import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ApiError,
  apiDeleteSession,
  apiSaveSession,
  apiStartSession,
  apiSuggestions,
  mediaUrl,
  type SetInput,
} from "../api";
import { useI18n } from "../i18n/I18nContext";
import { tDayLabel } from "../i18n/plan";
import { translateName } from "../i18n/translateName";
import { playRestSignal, prepareRestSignal } from "../restSignal";
import { isCardio } from "../sessionTime";
import type { Alternative, ExercisePreview, Suggestion } from "../types";
import {
  clearDraft,
  emptyRows,
  writeDraft,
  type DraftEntry,
  type DraftRow,
  type WorkoutDraft,
} from "../workoutDraft";
import { ConfirmDialog } from "./ConfirmDialog";
import { ExerciseSwap } from "./ExerciseSwap";
import { RestTimer } from "./RestTimer";
import { DisplayHeading } from "./ui/DisplayHeading";
import { Icon } from "./ui/Icon";
import { Tally } from "./ui/Tally";
import { useToast } from "./ui/Toast";

const clock = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
};

const withSuggestion = (entry: DraftEntry, next: Suggestion): DraftEntry => ({
  ...entry,
  rows: entry.rows.map((r) =>
    r.done || r.weight !== "" || r.reps !== String(entry.repsMin)
      ? r
      : { ...r, reps: String(next.reps), weight: next.weight ? String(next.weight) : "" },
  ),
});

async function openSession(dayId: string) {
  try {
    return await apiStartSession(dayId);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return apiStartSession();
    throw err;
  }
}

export function WorkoutLogger({
  initial,
  onDone,
  onCancel,
  onOpenExercise,
}: {
  initial: WorkoutDraft;
  onDone: () => void;
  onCancel: () => void;
  onOpenExercise: (ex: ExercisePreview) => void;
}) {
  const { t, lang } = useI18n();
  const { toast } = useToast();

  const [draft, setDraft] = useState(initial);
  const [suggestions, setSuggestions] = useState<Map<string, Suggestion | null>>(new Map());
  const [now, setNow] = useState(Date.now());
  const [busy, setBusy] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [failed, setFailed] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [swapping, setSwapping] = useState<number | null>(null);
  const closed = useRef(false);

  const { entries, notes, restEndsAt } = draft;

  useEffect(() => {
    if (!closed.current) writeDraft(draft);
  }, [draft]);

  const opened = useRef(false);
  useEffect(() => {
    if (opened.current || initial.sessionId) return;
    opened.current = true;
    openSession(initial.dayId)
      .then((s) => {
        if (closed.current) return void apiDeleteSession(s.id).catch(() => {});
        setDraft((d) => ({ ...d, sessionId: s.id }));
      })
      .catch(() => {});
  }, [initial]);

  const suggest = useCallback((list: DraftEntry[]) => {
    const items = list
      .filter((e) => !isCardio(e.slot))
      .map((e) => ({
        exerciseId: e.exercise.id,
        sets: e.sets,
        repsMin: e.repsMin,
        repsMax: e.repsMax,
      }));
    if (!items.length) return;
    apiSuggestions(items)
      .then((found) => {
        const byId = new Map(found.map((s) => [s.exerciseId, s]));
        setSuggestions(
          (prev) =>
            new Map([
              ...prev,
              ...items.map((i) => [i.exerciseId, byId.get(i.exerciseId) ?? null] as const),
            ]),
        );
        setDraft((d) => ({
          ...d,
          entries: d.entries.map((e) => {
            const next = byId.get(e.exercise.id);
            return next ? withSuggestion(e, next) : e;
          }),
        }));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    suggest(initial.entries);
  }, [initial, suggest]);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const setRest = useCallback(
    (endsAt: number | null) => setDraft((d) => ({ ...d, restEndsAt: endsAt })),
    [],
  );

  const restDone = useCallback(() => {
    setRest(null);
    if (restEndsAt && Date.now() - restEndsAt < 5000) {
      playRestSignal();
      toast(t("restDone"), "success");
    }
  }, [restEndsAt, setRest, toast, t]);

  const editRows = (exIdx: number, edit: (rows: DraftRow[]) => DraftRow[]) =>
    setDraft((d) => ({
      ...d,
      entries: d.entries.map((e, i) => (i === exIdx ? { ...e, rows: edit(e.rows) } : e)),
    }));

  const patch = (exIdx: number, setIdx: number, next: Partial<DraftRow>) =>
    editRows(exIdx, (rows) => rows.map((r, j) => (j === setIdx ? { ...r, ...next } : r)));

  const addSet = (exIdx: number) =>
    editRows(exIdx, (rows) => [
      ...rows,
      { ...(rows[rows.length - 1] ?? { reps: "10", weight: "" }), done: false },
    ]);

  const removeSet = (exIdx: number) => {
    const target = entries[exIdx].rows.map((r) => r.done).lastIndexOf(false);
    if (target < 0 || entries[exIdx].rows.length < 2) return;
    editRows(exIdx, (rows) => rows.filter((_, j) => j !== target));
    const pending = entries.some((e, i) =>
      e.rows.some((r, j) => !r.done && !(i === exIdx && j === target)),
    );
    if (!pending) setRest(null);
  };

  const toggleSet = (exIdx: number, setIdx: number) => {
    const entry = entries[exIdx];
    const done = !entry.rows[setIdx].done;
    patch(exIdx, setIdx, { done });
    if (!done || !entry.restSec) return;
    const pending = entries.some((e, i) =>
      e.rows.some((r, j) => !r.done && !(i === exIdx && j === setIdx)),
    );
    if (!pending) return setRest(null);
    prepareRestSignal();
    setRest(Date.now() + entry.restSec * 1000);
  };

  const applySwap = (exIdx: number, { fitsKit: _fitsKit, ...exercise }: Alternative) => {
    const old = entries[exIdx];
    const done = old.rows.filter((r) => r.done);
    const left = Math.max(1, old.rows.length - done.length);
    const fresh: DraftEntry = { ...old, exercise, rows: emptyRows(old, left) };
    setDraft((d) => ({
      ...d,
      entries: d.entries.flatMap((e, i) =>
        i !== exIdx ? [e] : done.length ? [{ ...old, rows: done }, fresh] : [fresh],
      ),
    }));
    setSwapping(null);
    suggest([fresh]);
  };

  const payload = useMemo<SetInput[]>(
    () =>
      entries.flatMap((e) =>
        e.rows
          .map((r, j) => ({ r, j }))
          .filter(({ r }) => r.done && Number(r.reps) > 0)
          .map(({ r, j }) => ({
            exerciseId: e.exercise.id,
            setNumber: j + 1,
            reps: Number(r.reps),
            weight: Number(r.weight) || 0,
          })),
      ),
    [entries],
  );

  const doneSets = entries.reduce((n, e) => n + e.rows.filter((r) => r.done).length, 0);
  const totalSets = entries.reduce((n, e) => n + e.rows.length, 0);

  const finish = async () => {
    if (!payload.length) {
      setEmpty(true);
      return;
    }
    setBusy(true);
    setFailed(false);
    const save = (id: string) => apiSaveSession(id, { sets: payload, notes, finish: true });
    const reopen = async () => {
      const { id } = await openSession(draft.dayId);
      setDraft((d) => ({ ...d, sessionId: id }));
      return save(id);
    };
    try {
      if (draft.sessionId) {
        await save(draft.sessionId).catch((err) => {
          if (err instanceof ApiError && err.status === 404) return reopen();
          throw err;
        });
      } else {
        await reopen();
      }
      closed.current = true;
      clearDraft();
      toast(t("workoutSaved"), "success");
      onDone();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const discard = () => {
    closed.current = true;
    clearDraft();
    if (draft.sessionId) apiDeleteSession(draft.sessionId).catch(() => {});
    onCancel();
  };

  const number = (n: number) => n.toLocaleString(lang);

  const lastTime = ({ sets }: Suggestion) => {
    const [{ weight }] = sets;
    if (sets.every((s) => s.weight === weight)) {
      const reps = sets.map((s) => s.reps).join(", ");
      return weight ? `${number(weight)} kg × ${reps}` : `${reps} ${t("repsCol").toLowerCase()}`;
    }
    return sets.map((s) => `${number(s.weight)} kg × ${s.reps}`).join(" · ");
  };

  const adviceOf = (s: Suggestion) => {
    const values = { n: number(s.weight), r: s.reps };
    if (s.advice === "reps") return t("adviceReps", values);
    if (s.advice === "hold") return t("adviceHold", values);
    if (s.assisted) return t(s.advice === "up" ? "adviceLessHelp" : "adviceMoreHelp", values);
    return t(s.advice === "up" ? "adviceUp" : "adviceDown", values);
  };

  const guidance = (e: DraftEntry) => {
    const found = suggestions.get(e.exercise.id);
    if (found === undefined) return null;
    if (found) {
      return (
        <p className="logadvice">
          <span>
            {t("lastTime")} {lastTime(found)}
          </span>
          <strong>
            <Icon name={found.advice === "up" ? "zap" : "info"} size={16} />
            {adviceOf(found)}
          </strong>
        </p>
      );
    }
    return e.exercise.equipment === "body weight" ? null : (
      <p className="logadvice">
        <span>{t("firstTime")}</span>
      </p>
    );
  };

  const swapEntry = swapping === null ? null : entries[swapping];

  const finishButton = (className: string) => (
    <button
      className={`btn primary ${className}${busy ? " loading" : ""}`}
      onClick={finish}
      disabled={busy}
      aria-busy={busy}
    >
      {busy && <span className="btn-spinner" aria-hidden="true" />}
      <span>{t("finish")}</span>
    </button>
  );

  return (
    <div className="logger" data-resting={restEndsAt ? "" : undefined}>
      <header className="logger-head">
        <div>
          <span className="daycard-index">{t("workoutTitle")}</span>
          <DisplayHeading small text={tDayLabel(draft.label, lang)} />
          <p className="hint">
            {t("elapsed")} {clock(now - draft.startedAt)} ·{" "}
            {t("setsDone", { n: doneSets, total: totalSets })}
          </p>
          <p className="hint">{t("autosaved")}</p>
        </div>
        <div className="logger-actions">
          <button className="btn secondary" onClick={() => setConfirming(true)}>
            {t("discard")}
          </button>
          {finishButton("")}
        </div>
      </header>

      {entries.map((e, exIdx) => {
        const cardio = isCardio(e.slot);
        const name = translateName(e.exercise.name, lang);
        return (
          <section className="logblock" key={`${e.exercise.id}-${exIdx}`}>
            <div className="logblock-top">
              <button
                type="button"
                className="logblock-head"
                onClick={() => onOpenExercise(e.exercise)}
                title={t("viewExercise")}
              >
                <img src={mediaUrl(e.exercise.image)} alt="" loading="lazy" />
                <div>
                  <strong>{name}</strong>
                  <small>
                    {cardio
                      ? t("minutesRange", { a: e.repsMin, b: e.repsMax })
                      : `${e.sets} × ${e.repsMin}–${e.repsMax} · ${t("restN", { n: e.restSec })}`}
                  </small>
                </div>
              </button>
              <button
                className="btn icon ghost"
                onClick={() => setSwapping(exIdx)}
                aria-label={t("swapAria", { name })}
                title={t("swapToday")}
              >
                <Icon name="swap" size={18} />
              </button>
            </div>

            {!cardio && guidance(e)}

            <Tally total={e.rows.length} done={e.rows.filter((r) => r.done).length} />

            <table className="settable">
              <thead>
                <tr>
                  <th>{t("setCol")}</th>
                  <th>{t(cardio ? "minutesCol" : "repsCol")}</th>
                  {!cardio && <th>{t("weightCol")}</th>}
                  <th />
                </tr>
              </thead>
              <tbody>
                {e.rows.map((r, setIdx) => (
                  <tr key={setIdx} className={r.done ? "done" : ""}>
                    <td className="setnum">{setIdx + 1}</td>
                    <td>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        value={r.reps}
                        aria-label={t(cardio ? "minutesCol" : "repsCol")}
                        onChange={(ev) => patch(exIdx, setIdx, { reps: ev.target.value })}
                      />
                    </td>
                    {!cardio && (
                      <td>
                        <input
                          type="number"
                          inputMode="decimal"
                          min={0}
                          step="0.5"
                          placeholder="0"
                          value={r.weight}
                          aria-label={t("weightCol")}
                          onChange={(ev) => patch(exIdx, setIdx, { weight: ev.target.value })}
                        />
                      </td>
                    )}
                    <td>
                      <button
                        className="checkbtn"
                        onClick={() => toggleSet(exIdx, setIdx)}
                        aria-pressed={r.done}
                        aria-label={`${t("setCol")} ${setIdx + 1}`}
                      >
                        <Icon name="check" size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {!cardio && (
              <div className="preview-actions">
                <button
                  className="btn secondary"
                  onClick={() => removeSet(exIdx)}
                  disabled={e.rows.length < 2 || e.rows.every((r) => r.done)}
                  aria-label={t("removeSetAria", { name })}
                >
                  <Icon name="minus" size={16} />
                  {t("removeSet")}
                </button>
                <button
                  className={`btn ${e.rows.every((r) => r.done) ? "primary" : "secondary"}`}
                  onClick={() => addSet(exIdx)}
                >
                  <Icon name="plus" size={16} />
                  {t("addSet")}
                </button>
              </div>
            )}
          </section>
        );
      })}

      <div className="field">
        <label className="field-label" htmlFor="workout-notes">
          {t("notesLabel")}
        </label>
        <textarea
          id="workout-notes"
          rows={3}
          value={notes}
          onChange={(ev) => setDraft((d) => ({ ...d, notes: ev.target.value }))}
          placeholder={t("notesPlaceholder")}
        />
      </div>

      {(failed || (empty && !payload.length)) && (
        <p className="form-error" role="alert">
          <Icon name="alert-circle" size={18} />
          {t(failed ? "workoutFailed" : "emptyWorkout")}
        </p>
      )}

      {finishButton("lg block")}

      {restEndsAt && <RestTimer endsAt={restEndsAt} onChange={setRest} onDone={restDone} />}

      {swapEntry && swapping !== null && (
        <ExerciseSwap
          current={swapEntry.exercise}
          slot={swapEntry.slot}
          level={draft.level}
          equipment={draft.equipment}
          place={draft.place ?? undefined}
          exclude={entries.map((e) => e.exercise.id)}
          note={t("swapTodayNote")}
          onPick={(alt) => applySwap(swapping, alt)}
          onClose={() => setSwapping(null)}
        />
      )}

      {confirming && (
        <ConfirmDialog
          message={t("discardConfirm")}
          confirmLabel={t("discard")}
          onConfirm={discard}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}
