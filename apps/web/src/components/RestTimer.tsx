import { useEffect, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { Icon } from "./ui/Icon";

const STEP_SEC = 15;

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export function RestTimer({
  endsAt,
  onChange,
  onDone,
}: {
  endsAt: number;
  onChange: (endsAt: number | null) => void;
  onDone: () => void;
}) {
  const { t } = useI18n();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [endsAt]);

  const left = Math.max(0, Math.ceil((endsAt - now) / 1000));

  useEffect(() => {
    if (left === 0) onDone();
  }, [left, onDone]);

  return (
    <div className="resttimer" role="group" aria-label={t("restTitle")}>
      <span className="resttimer-time">
        <small>{t("restTitle")}</small>
        <strong role="timer">{clock(left)}</strong>
      </span>
      <button
        className="btn secondary"
        onClick={() => onChange(endsAt - STEP_SEC * 1000)}
        aria-label={t("restLess")}
      >
        −15
      </button>
      <button
        className="btn secondary"
        onClick={() => onChange(endsAt + STEP_SEC * 1000)}
        aria-label={t("restMore")}
      >
        +15
      </button>
      <button className="btn icon ghost" onClick={() => onChange(null)} aria-label={t("restSkip")}>
        <Icon name="x" size={20} />
      </button>
    </div>
  );
}
