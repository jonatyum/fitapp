import { useCallback, useEffect, useRef, useState } from "react";
import { apiGenerateRoutine, apiSaveRoutine } from "../api";
import { useAuth } from "../auth/AuthContext";
import { useI18n } from "../i18n/I18nContext";
import {
  GOALS,
  LEVELS,
  tGoal,
  tGoalDesc,
  tLevel,
  tLevelDesc,
  tSplit,
} from "../i18n/plan";
import type {
  Alternative,
  ExercisePreview,
  GeneratedRoutine,
  Goal,
  Level,
  Routine,
} from "../types";
import { ALL_KIT, KIT_GROUPS, readKit, saveKit } from "../gymKit";
import { DayCard, type DayExercise } from "./DayCard";
import { ExerciseSwap } from "./ExerciseSwap";
import { gsap, reducedMotion, useGSAP } from "../motion";
import { Icon } from "./ui/Icon";
import { DisplayHeading } from "./ui/DisplayHeading";
import { Tally } from "./ui/Tally";

const DAY_CHOICES = [2, 3, 4, 5, 6];

const MINUTE_CHOICES = [30, 45, 60, 75];

type Step = "goal" | "days" | "minutes" | "level" | "equipment" | "preview";
const ORDER: Step[] = ["goal", "days", "minutes", "level", "equipment", "preview"];
const QUESTION_COUNT = ORDER.length - 1;

export function RoutineWizard({
  onSaved,
  onCancel,
  onOpenExercise,
  onRequireAuth,
}: {
  onSaved: (routine: Routine) => void;
  onCancel: () => void;
  /** Ver la ficha de un ejercicio del plan antes de guardarlo. */
  onOpenExercise: (ex: ExercisePreview) => void;
  /** El plan se arma sin cuenta; guardarlo sí la exige. */
  onRequireAuth: () => void;
}) {
  const { t, tv, lang } = useI18n();
  const { user } = useAuth();

  const [step, setStep] = useState<Step>("goal");
  const [goal, setGoal] = useState<Goal>("hypertrophy");
  const [days, setDays] = useState(4);
  const [level, setLevel] = useState<Level>("beginner");
  const [minutes, setMinutes] = useState(60);
  const [picking, setPicking] = useState(() => readKit() !== null);
  const [equipment, setEquipment] = useState<string[]>(() => readKit() ?? ALL_KIT);

  const [plan, setPlan] = useState<GeneratedRoutine | null>(null);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  /** guardado en espera de que el usuario termine de crear su cuenta */
  const [pendingSave, setPendingSave] = useState(false);
  /** ejercicio del preview que se está cambiando; el plan aún no existe en el servidor */
  const [swapping, setSwapping] = useState<{
    dayIndex: number;
    position: number;
    current: DayExercise;
  } | null>(null);

  // El plan todavía no está guardado, así que el cambio es puramente local:
  // se aplica sobre el borrador y se persiste cuando el usuario guarda.
  const applySwap = (alt: Alternative) => {
    if (!swapping) return;
    const { dayIndex, position } = swapping;
    // `fitsKit` describe la alternativa frente al kit, no al ejercicio: no
    // tiene sentido guardarlo dentro del plan.
    const { fitsKit: _fitsKit, ...picked } = alt;
    setPlan((prev) =>
      prev
        ? {
            ...prev,
            days: prev.days.map((d, i) =>
              i !== dayIndex
                ? d
                : {
                    ...d,
                    exercises: d.exercises.map((e, j) =>
                      j !== position ? e : { ...e, exercise: { ...e.exercise, ...picked } },
                    ),
                  },
            ),
          }
        : prev,
    );
    setSwapping(null);
  };

  const toggleEquipment = (value: string) =>
    setEquipment((prev) =>
      prev.includes(value) ? prev.filter((e) => e !== value) : [...prev, value],
    );

  const generate = async () => {
    const partial = picking && equipment.length < ALL_KIT.length;
    setBusy(true);
    setError(false);
    saveKit(partial ? equipment : null);
    try {
      const p = await apiGenerateRoutine({
        goal,
        level,
        daysPerWeek: days,
        minutes,
        equipment: partial ? equipment : [],
      });
      setPlan(p);
      if (!name) setName(`${tGoal(goal, lang)} · ${t("perWeek", { n: days })}`);
      setStep("preview");
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  const save = useCallback(async () => {
    if (!plan) return;
    setBusy(true);
    setError(false);
    try {
      onSaved(await apiSaveRoutine(plan, name));
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }, [plan, name, onSaved]);

  // En cuanto la cuenta existe se guarda solo: el usuario ya pulsó guardar una
  // vez y volver a pedírselo sería cobrarle dos veces el mismo gesto.
  useEffect(() => {
    if (!user || !pendingSave) return;
    setPendingSave(false);
    save();
  }, [user, pendingSave, save]);

  const requestSave = () => {
    if (!user) {
      setPendingSave(true);
      onRequireAuth();
      return;
    }
    save();
  };

  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const options = gsap.utils.toArray(".choice, .chip");
      if (!options.length || reducedMotion()) return;
      gsap.fromTo(
        options,
        { x: 48 },
        {
          x: 0,
          duration: 0.4,
          ease: "power4.out",
          stagger: { amount: 0.16 },
          clearProps: "transform",
        },
      );
    },
    { scope: root, dependencies: [step] },
  );

  const stepIndex = ORDER.indexOf(step);
  const goBack = () =>
    stepIndex === 0 ? onCancel() : setStep(ORDER[stepIndex - 1]);

  return (
    <div className="wizard" ref={root}>
      <h1 className="sr-only">{t("newRoutine")}</h1>

      <div className="wizard-head">
        <button className="btn ghost" onClick={goBack}>
          <Icon name="chevron-left" size={18} />
          {t("back")}
        </button>
        <Tally total={QUESTION_COUNT} done={stepIndex} />
      </div>

      {step === "goal" && (
        <fieldset className="wizard-step">
          <DisplayHeading as="legend" small text={t("wizGoal")} />
          <div className="choice-grid">
            {GOALS.map((g) => (
              <button
                key={g}
                className="choice"
                aria-pressed={goal === g}
                onClick={() => {
                  setGoal(g);
                  setStep("days");
                }}
              >
                <strong>{tGoal(g, lang)}</strong>
                <small>{tGoalDesc(g, lang)}</small>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === "days" && (
        <fieldset className="wizard-step">
          <DisplayHeading as="legend" small text={t("wizDays")} />
          <div className="choice-row">
            {DAY_CHOICES.map((d) => (
              <button
                key={d}
                className="choice big"
                aria-pressed={days === d}
                onClick={() => {
                  setDays(d);
                  setStep("minutes");
                }}
              >
                <strong>{d}</strong>
                <small>{t("daysValue", { n: d })}</small>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === "minutes" && (
        <fieldset className="wizard-step">
          <DisplayHeading as="legend" small text={t("wizMinutes")} />
          <div className="choice-pairs">
            {MINUTE_CHOICES.map((m) => (
              <button
                key={m}
                className="choice big"
                aria-pressed={minutes === m}
                onClick={() => {
                  setMinutes(m);
                  setStep("level");
                }}
              >
                <strong>{m}</strong>
                <small>{t("minutesValue")}</small>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === "level" && (
        <fieldset className="wizard-step">
          <DisplayHeading as="legend" small text={t("wizLevel")} />
          <div className="choice-grid">
            {LEVELS.map((l) => (
              <button
                key={l}
                className="choice"
                aria-pressed={level === l}
                onClick={() => {
                  setLevel(l);
                  setStep("equipment");
                }}
              >
                <strong>{tLevel(l, lang)}</strong>
                <small>{tLevelDesc(l, lang)}</small>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === "equipment" && (
        <fieldset className="wizard-step">
          <DisplayHeading as="legend" small text={t("wizGym")} />
          <div className="choice-grid">
            <button className="choice" aria-pressed={!picking} onClick={() => setPicking(false)}>
              <strong>{t("kitAll")}</strong>
              <small>{t("kitAllDesc")}</small>
            </button>
            <button className="choice" aria-pressed={picking} onClick={() => setPicking(true)}>
              <strong>{t("kitSome")}</strong>
              <small>{t("kitSomeDesc")}</small>
            </button>
          </div>

          {picking && (
            <div className="kit">
              <div className="kit-bulk">
                <button className="btn ghost" onClick={() => setEquipment(ALL_KIT)}>
                  {t("selectAll")}
                </button>
                <button className="btn ghost" onClick={() => setEquipment([])}>
                  {t("clearSel")}
                </button>
              </div>
              {KIT_GROUPS.map((group) => (
                <section key={group.id} aria-label={group.label[lang]}>
                  <h2 className="section-label">{group.label[lang]}</h2>
                  <div className="check-grid">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        className="chip"
                        aria-pressed={equipment.includes(item.id)}
                        onClick={() => toggleEquipment(item.id)}
                      >
                        {equipment.includes(item.id) && <Icon name="check" size={14} />}
                        {item.label[lang]}
                      </button>
                    ))}
                  </div>
                </section>
              ))}
              {equipment.length === 0 && <p className="hint">{t("kitEmpty")}</p>}
            </div>
          )}

          <div className="wizard-actions">
            <button
              className={`btn primary lg${busy ? " loading" : ""}`}
              onClick={generate}
              disabled={busy || (picking && equipment.length === 0)}
              aria-busy={busy}
            >
              {busy && <span className="btn-spinner" aria-hidden="true" />}
              <span>{t("generateRoutine")}</span>
            </button>
          </div>
          {error && (
            <p className="form-error" role="alert">
              <Icon name="alert-circle" size={18} />
              {t("errGeneric")}
            </p>
          )}
        </fieldset>
      )}

      {step === "preview" && plan && (
        <>
          <div className="preview-head">
            <div className="field grow">
              <label className="field-label" htmlFor="routine-name">
                {t("routineNameLabel")}
              </label>
              <input
                id="routine-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("routineNamePlaceholder")}
              />
            </div>
            <div className="preview-actions">
              <button className="btn secondary" onClick={generate} disabled={busy}>
                <Icon name="refresh" size={18} />
                {t("regenerate")}
              </button>
              <button
                className={`btn primary${busy ? " loading" : ""}`}
                onClick={requestSave}
                disabled={busy}
                aria-busy={busy}
              >
                {busy && <span className="btn-spinner" aria-hidden="true" />}
                <span>{t("saveRoutine")}</span>
              </button>
            </div>
          </div>
          <p className="hint">
            {tSplit(plan.split, lang)} · {t("perWeek", { n: plan.daysPerWeek })} ·{" "}
            {tGoal(plan.goal, lang)} · {tLevel(plan.level, lang)}
          </p>
          {!!plan.missing?.length && (
            <p className="hint">
              {t("planMissing", { list: plan.missing.map((slot) => tv(slot)).join(", ") })}
            </p>
          )}
          {!user && <p className="hint">{t("saveNeedsAccount")}</p>}
          {error && (
            <p className="form-error" role="alert">
              <Icon name="alert-circle" size={18} />
              {t("errGeneric")}
            </p>
          )}

          <div className="daylist">
            {plan.days.map((d, i) => (
              <DayCard
                key={i}
                day={d}
                index={i}
                onOpenExercise={onOpenExercise}
                onSwap={(e, position) => setSwapping({ dayIndex: i, position, current: e })}
              />
            ))}
          </div>
        </>
      )}

      {swapping && plan && (
        <ExerciseSwap
          current={swapping.current.exercise}
          slot={swapping.current.slot}
          level={plan.level}
          equipment={plan.equipment}
          place={plan.place}
          // Todo el día, para no ofrecer algo que ya está prescrito ahí.
          exclude={plan.days[swapping.dayIndex].exercises.map((e) => e.exercise.id)}
          onPick={applySwap}
          onClose={() => setSwapping(null)}
        />
      )}
    </div>
  );
}
