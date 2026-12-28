import { useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import {
  calendarFile,
  defaultDays,
  googleCalendarUrl,
  WEEK_DAYS,
  type WeekDay,
} from "../reminders";
import { Dialog } from "./ui/Dialog";
import { Icon } from "./ui/Icon";

const MONDAY = new Date(2024, 0, 1);
const TIMES = Array.from({ length: 96 }, (_, i) => {
  const hours = String(Math.floor(i / 4)).padStart(2, "0");
  const minutes = String((i % 4) * 15).padStart(2, "0");
  return `${hours}:${minutes}`;
});

export function ReminderDialog({
  daysPerWeek,
  minutes,
  onClose,
}: {
  daysPerWeek: number;
  minutes: number;
  onClose: () => void;
}) {
  const { t, lang } = useI18n();
  const [days, setDays] = useState<WeekDay[]>(defaultDays(daysPerWeek));
  const [time, setTime] = useState("18:00");

  const dayName = new Intl.DateTimeFormat(lang, { weekday: "short" });
  const nameOf = (index: number) =>
    dayName.format(new Date(MONDAY.getFullYear(), MONDAY.getMonth(), MONDAY.getDate() + index));

  const timeFormat = new Intl.DateTimeFormat(lang, { timeStyle: "short" });
  const timeLabel = (value: string) => {
    const [hours, minutes] = value.split(":").map(Number);
    return timeFormat.format(new Date(2024, 0, 1, hours, minutes));
  };

  const toggle = (day: WeekDay) =>
    setDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));

  const ready = days.length > 0;
  const reminder = {
    title: t("reminderEvent"),
    details: window.location.origin,
    days,
    time,
    minutes,
  };

  const download = () => {
    const url = URL.createObjectURL(calendarFile(reminder));
    const link = document.createElement("a");
    link.href = url;
    link.download = "una-mas.ics";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };

  return (
    <Dialog title={t("reminderTitle")} onClose={onClose}>
      <div className="reminder">
        <p>{t("reminderLead")}</p>
        <div className="reminder-days" role="group" aria-label={t("reminderDays")}>
          {WEEK_DAYS.map((day, i) => (
            <button
              key={day}
              className="chip capitalize"
              aria-pressed={days.includes(day)}
              onClick={() => toggle(day)}
            >
              {nameOf(i)}
              <Icon name={days.includes(day) ? "check" : "plus"} size={14} />
            </button>
          ))}
        </div>
        <div className="field">
          <label className="field-label" htmlFor="reminder-time">
            {t("reminderTime")}
          </label>
          <div className="select">
            <select id="reminder-time" value={time} onChange={(e) => setTime(e.target.value)}>
              {TIMES.map((option) => (
                <option key={option} value={option}>
                  {timeLabel(option)}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" size={18} />
          </div>
        </div>
        <button
          className="btn primary lg block"
          disabled={!ready}
          onClick={() => window.open(googleCalendarUrl(reminder), "_blank", "noopener")}
        >
          <Icon name="calendar" size={18} />
          {t("reminderGoogle")}
        </button>
        <button className="btn secondary lg block" disabled={!ready} onClick={download}>
          {t("reminderFile")}
        </button>
        <p className="hint">{t("reminderHint")}</p>
      </div>
    </Dialog>
  );
}
