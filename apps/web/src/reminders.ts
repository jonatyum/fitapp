export const WEEK_DAYS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"] as const;
export type WeekDay = (typeof WEEK_DAYS)[number];

const DEFAULTS: Record<number, WeekDay[]> = {
  2: ["MO", "TH"],
  3: ["MO", "WE", "FR"],
  4: ["MO", "TU", "TH", "FR"],
  5: ["MO", "TU", "WE", "TH", "FR"],
  6: ["MO", "TU", "WE", "TH", "FR", "SA"],
};

export const defaultDays = (perWeek: number) => DEFAULTS[perWeek] ?? DEFAULTS[3];

interface Reminder {
  title: string;
  details: string;
  days: WeekDay[];
  time: string;
  minutes: number;
}

const pad = (n: number) => String(n).padStart(2, "0");

const stamp = (d: Date) =>
  `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

function firstStart(days: WeekDay[], time: string): Date {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  if (date <= new Date()) date.setDate(date.getDate() + 1);
  while (!days.includes(WEEK_DAYS[(date.getDay() + 6) % 7])) date.setDate(date.getDate() + 1);
  return date;
}

function scheduleOf({ days, time, minutes }: Reminder) {
  const start = firstStart(days, time);
  const end = new Date(start.getTime() + minutes * 60_000);
  return {
    start: stamp(start),
    end: stamp(end),
    rule: `FREQ=WEEKLY;BYDAY=${WEEK_DAYS.filter((d) => days.includes(d)).join(",")}`,
  };
}

export function googleCalendarUrl(reminder: Reminder): string {
  const { start, end, rule } = scheduleOf(reminder);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: reminder.title,
    details: reminder.details,
    dates: `${start}/${end}`,
    recur: `RRULE:${rule}`,
    ctz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const escapeText = (text: string) => text.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n");

export function calendarFile(reminder: Reminder): Blob {
  const { start, end, rule } = scheduleOf(reminder);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Una Mas//Entrenamientos//ES",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@unamas`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `RRULE:${rule}`,
    `SUMMARY:${escapeText(reminder.title)}`,
    `DESCRIPTION:${escapeText(reminder.details)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeText(reminder.title)}`,
    "TRIGGER:-PT30M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
}
