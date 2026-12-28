const DAY_MS = 24 * 60 * 60 * 1000;
const RETURN_FROM_DAYS = 7;
const FOURTH_WEEK_DAYS = 21;

export interface Usage {
  routines: number;
  finishedAt: Date[];
}

export interface FunnelStep {
  id: "accounts" | "plan" | "first" | "second" | "returned" | "fourthWeek";
  count: number;
  of: number;
}

const daysSinceFirst = (dates: Date[], at: Date) =>
  (at.getTime() - Math.min(...dates.map((d) => d.getTime()))) / DAY_MS;

export function funnelOf(users: Usage[], now = new Date()): FunnelStep[] {
  const trained = users.filter((u) => u.finishedAt.length > 0);
  const startedBefore = (days: number) =>
    trained.filter((u) => daysSinceFirst(u.finishedAt, now) >= days);
  const trainedAfter = (list: Usage[], days: number) =>
    list.filter((u) => u.finishedAt.some((d) => daysSinceFirst(u.finishedAt, d) >= days)).length;

  const pastWeek = startedBefore(RETURN_FROM_DAYS);
  const pastMonth = startedBefore(FOURTH_WEEK_DAYS + 7);

  return [
    { id: "accounts", count: users.length, of: users.length },
    {
      id: "plan",
      count: users.filter((u) => u.routines > 0 || u.finishedAt.length > 0).length,
      of: users.length,
    },
    { id: "first", count: trained.length, of: users.length },
    {
      id: "second",
      count: trained.filter((u) => u.finishedAt.length > 1).length,
      of: users.length,
    },
    { id: "returned", count: trainedAfter(pastWeek, RETURN_FROM_DAYS), of: pastWeek.length },
    {
      id: "fourthWeek",
      count: trainedAfter(pastMonth, FOURTH_WEEK_DAYS),
      of: pastMonth.length,
    },
  ];
}
