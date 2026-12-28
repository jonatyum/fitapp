import type { Prescription } from "./types";

const WARMUP_SEC = 5 * 60;
const SET_WORK_SEC = 45;
const TRANSITION_SEC = 90;

export const isCardio = (slot: string) => slot === "cardio";

export function minutesOf(exercises: (Prescription & { slot: string })[]): number {
  const work = exercises.reduce(
    (sum, e) =>
      sum +
      (isCardio(e.slot)
        ? ((e.repsMin + e.repsMax) / 2) * 60
        : e.sets * SET_WORK_SEC + (e.sets - 1) * e.restSec),
    0,
  );
  return Math.round((WARMUP_SEC + work + Math.max(0, exercises.length - 1) * TRANSITION_SEC) / 60);
}
