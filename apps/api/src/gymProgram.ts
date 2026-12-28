import {
  gymKitOf,
  loadGymCatalog,
  PATTERNS,
  type GymExercise,
  type Pattern,
} from "./gymCatalog.js";
import type {
  Alternative,
  GeneratedDay,
  GeneratedExercise,
  GeneratedRoutine,
  Goal,
  Level,
} from "./generator.js";

export const SESSION_MINUTES = [30, 45, 60, 75] as const;
export type SessionMinutes = (typeof SESSION_MINUTES)[number];

export const sessionMinutesOf = (value: unknown): SessionMinutes =>
  SESSION_MINUTES.find((m) => m === Number(value)) ?? 60;

const LEVEL_INDEX: Record<Level, 0 | 1 | 2> = { beginner: 0, intermediate: 1, advanced: 2 };

interface Template {
  label: string;
  patterns: Pattern[];
}

const FULL_A: Template = {
  label: "fullbody-a",
  patterns: ["knee", "chest-press", "pulldown", "leg-curl", "lateral-raise", "abs", "triceps", "calf"],
};
const FULL_B: Template = {
  label: "fullbody-b",
  patterns: ["hinge", "row", "incline-press", "leg-extension", "curl", "abs", "rear-delt", "calf"],
};
const FULL_C: Template = {
  label: "fullbody-c",
  patterns: ["glute", "pulldown", "shoulder-press", "knee", "triceps", "obliques", "fly", "curl"],
};
const UPPER_A: Template = {
  label: "upper",
  patterns: ["chest-press", "row", "shoulder-press", "pulldown", "triceps", "curl", "lateral-raise", "fly"],
};
const UPPER_B: Template = {
  label: "upper",
  patterns: ["pulldown", "incline-press", "row", "lateral-raise", "curl", "triceps", "rear-delt", "fly"],
};
const LOWER_A: Template = {
  label: "lower",
  patterns: ["knee", "hinge", "leg-extension", "calf", "abs", "leg-curl", "abduction", "adduction"],
};
const LOWER_B: Template = {
  label: "lower",
  patterns: ["glute", "knee", "leg-curl", "calf", "abs", "leg-extension", "lower-back", "abduction"],
};
const PUSH: Template = {
  label: "push",
  patterns: ["chest-press", "shoulder-press", "incline-press", "triceps", "lateral-raise", "fly", "triceps", "abs"],
};
const PULL: Template = {
  label: "pull",
  patterns: ["pulldown", "row", "curl", "rear-delt", "pulldown", "curl", "row", "lower-back"],
};
const LEGS: Template = {
  label: "legs",
  patterns: ["knee", "hinge", "leg-extension", "leg-curl", "calf", "glute", "abs", "adduction"],
};

const SPLITS: Record<number, { id: string; days: Template[] }> = {
  2: { id: "fullbody", days: [FULL_A, FULL_B] },
  3: { id: "fullbody", days: [FULL_A, FULL_B, FULL_C] },
  4: { id: "upperlower", days: [UPPER_A, LOWER_A, UPPER_B, LOWER_B] },
  5: { id: "ppl-ul", days: [PUSH, PULL, LEGS, UPPER_B, LOWER_B] },
  6: { id: "ppl", days: [PUSH, PULL, LEGS, PUSH, PULL, LEGS] },
};

interface Dose {
  sets: number;
  repsMin: number;
  repsMax: number;
  restSec: number;
}

const dose = (sets: number, repsMin: number, repsMax: number, restSec: number): Dose => ({
  sets,
  repsMin,
  repsMax,
  restSec,
});

const COMPOUND_DOSE: Record<Goal, [Dose, Dose, Dose]> = {
  strength: [dose(3, 6, 8, 120), dose(4, 4, 6, 180), dose(5, 3, 5, 180)],
  hypertrophy: [dose(3, 8, 12, 90), dose(4, 8, 12, 90), dose(4, 6, 10, 120)],
  endurance: [dose(2, 15, 20, 45), dose(3, 15, 20, 45), dose(4, 15, 20, 45)],
  fatloss: [dose(3, 12, 15, 60), dose(3, 12, 15, 60), dose(4, 12, 15, 60)],
};

const ISOLATION_DOSE: Record<Goal, [Dose, Dose, Dose]> = {
  strength: [dose(3, 8, 12, 75), dose(3, 8, 12, 75), dose(3, 8, 12, 90)],
  hypertrophy: [dose(3, 10, 15, 60), dose(3, 10, 15, 60), dose(4, 10, 15, 60)],
  endurance: [dose(2, 15, 20, 45), dose(3, 15, 20, 45), dose(3, 15, 20, 45)],
  fatloss: [dose(2, 12, 15, 45), dose(3, 12, 15, 45), dose(3, 12, 15, 45)],
};

const CARDIO_MINUTES: Record<SessionMinutes, [number, number]> = {
  30: [6, 8],
  45: [8, 10],
  60: [10, 15],
  75: [15, 20],
};

const CORE = new Set<Pattern>(["abs", "obliques", "lower-back"]);
const phaseOf = (p: Pattern) =>
  p === "cardio" ? 3 : CORE.has(p) ? 2 : PATTERNS[p].compound ? 0 : 1;

const WARMUP_SEC = 5 * 60;
const SET_WORK_SEC = 45;
const TRANSITION_SEC = 90;

export function estimateMinutes(exercises: (Dose & { slot: string })[]): number {
  const work = exercises.reduce(
    (sum, e) =>
      sum +
      (e.slot === "cardio"
        ? ((e.repsMin + e.repsMax) / 2) * 60
        : e.sets * SET_WORK_SEC + (e.sets - 1) * e.restSec),
    0,
  );
  return Math.round((WARMUP_SEC + work + Math.max(0, exercises.length - 1) * TRANSITION_SEC) / 60);
}

interface Planned extends GeneratedExercise {
  pattern: Pattern;
}

const toughestOf = (list: Planned[], floor: number) =>
  [...list]
    .filter((e) => e.pattern !== "cardio" && e.sets > floor)
    .sort(
      (a, b) =>
        Number(PATTERNS[a.pattern].compound) - Number(PATTERNS[b.pattern].compound) ||
        b.sets - a.sets,
    )[0];

function fitToTime(list: Planned[], minutes: number, level: Level): Planned[] {
  const day = [...list];
  const over = () => estimateMinutes(day) > minutes;
  const lifts = () => day.filter((e) => e.pattern !== "cardio").length;
  const dropLast = () => {
    const i = day.map((e) => e.pattern !== "cardio").lastIndexOf(true);
    day.splice(i, 1);
  };
  const trimSets = (floor: number) => {
    while (over()) {
      const target = toughestOf(day, floor);
      if (!target) return;
      target.sets -= 1;
    }
  };

  while (over() && lifts() > 4) dropLast();
  trimSets(3);
  while (over() && lifts() > 3) dropLast();
  while (over() && day.some((e) => e.restSec > 90)) {
    for (const e of day) if (e.restSec > 90) e.restSec -= 30;
  }
  trimSets(2);

  if (level !== "beginner") {
    for (const e of day.filter((x) => x.pattern !== "cardio" && x.sets < 4)) {
      e.sets += 1;
      if (over()) e.sets -= 1;
    }
  }
  return day;
}

const usable = (e: GymExercise, kit: Set<string> | null) =>
  !kit || e.kit.every((id) => kit.has(id));

function fitOf(e: GymExercise, level: Level, goal?: Goal) {
  const fit = e.fit[LEVEL_INDEX[level]];
  const heavy = goal === "strength" && level !== "beginner" && e.kit.includes("gym:barbell");
  return fit && heavy && PATTERNS[e.pattern].compound ? fit + 1 : fit;
}

function weightedPick(list: { item: GymExercise; weight: number }[]): GymExercise {
  let roll = Math.random() * list.reduce((sum, c) => sum + c.weight, 0);
  for (const c of list) {
    roll -= c.weight;
    if (roll < 0) return c.item;
  }
  return list[list.length - 1].item;
}

export interface GymInput {
  goal: Goal;
  level: Level;
  daysPerWeek: number;
  equipment: string[];
  minutes: SessionMinutes;
}

export interface GymRoutine extends GeneratedRoutine {
  minutes: SessionMinutes;
  missing: string[];
}

export async function generateGymRoutine(input: GymInput): Promise<GymRoutine> {
  const catalog = await loadGymCatalog();
  const daysPerWeek = Math.min(6, Math.max(2, Math.round(input.daysPerWeek) || 3));
  const split = SPLITS[daysPerWeek];
  const equipment = gymKitOf(input.equipment);
  const kit = equipment.length ? new Set(equipment) : null;
  const weekly = new Map<Pattern, GymExercise[]>();

  const choose = (pattern: Pattern, used: Set<string>): GymExercise | null => {
    const known = weekly.get(pattern) ?? [];
    const repeated = known.find((e) => !used.has(e.id));
    if (repeated) return repeated;

    const candidates = catalog
      .filter((e) => e.pattern === pattern && !used.has(e.id) && usable(e, kit))
      .map((item) => ({ item, weight: fitOf(item, input.level, input.goal) ** 3 }))
      .filter((c) => c.weight > 0);
    if (!candidates.length) return null;

    const loaded = candidates.filter((c) => c.item.kit.length > 0);
    const picked = weightedPick(CORE.has(pattern) || !loaded.length ? candidates : loaded);
    weekly.set(pattern, [...known, picked]);
    return picked;
  };

  const withCardio = input.goal === "fatloss" || input.goal === "endurance";
  const wanted = new Set<string>();
  const covered = new Set<string>();

  const days: GeneratedDay[] = split.days.map((template) => {
    const used = new Set<string>();
    const planned: Planned[] = [];

    for (const asked of withCardio ? [...template.patterns, "cardio" as const] : template.patterns) {
      wanted.add(PATTERNS[asked].slot);
      const picked = [asked, ...PATTERNS[asked].instead].reduce<GymExercise | null>(
        (found, pattern) => found ?? choose(pattern, used),
        null,
      );
      if (!picked) continue;

      const { slot, compound } = PATTERNS[picked.pattern];
      const again = planned.some((e) => e.pattern === picked.pattern);
      const [cardioMin, cardioMax] = CARDIO_MINUTES[input.minutes];
      const base =
        picked.pattern === "cardio"
          ? dose(1, cardioMin, cardioMax, 0)
          : (compound ? COMPOUND_DOSE : ISOLATION_DOSE)[input.goal][LEVEL_INDEX[input.level]];

      used.add(picked.id);
      covered.add(slot);
      planned.push({
        ...base,
        sets: again ? Math.max(2, base.sets - 1) : base.sets,
        slot,
        pattern: picked.pattern,
        exercise: picked.exercise,
      });
    }

    const exercises = fitToTime(planned, input.minutes, input.level)
      .sort((a, b) => phaseOf(a.pattern) - phaseOf(b.pattern))
      .map(({ pattern: _pattern, ...e }) => e);

    return {
      label: template.label,
      focus: [...new Set(exercises.map((e) => e.slot).filter((s) => s !== "cardio"))].slice(0, 4),
      exercises,
    };
  });

  return {
    name: "",
    goal: input.goal,
    level: input.level,
    daysPerWeek,
    split: split.id,
    equipment,
    place: "gym",
    minutes: input.minutes,
    missing: [...wanted].filter((slot) => !covered.has(slot)),
    days,
  };
}

export interface GymAlternativesInput {
  exerciseId?: string;
  slot: string;
  level: Level;
  equipment: string[];
  exclude?: string[];
  limit?: number;
}

export async function gymAlternatives(input: GymAlternativesInput): Promise<Alternative[]> {
  const catalog = await loadGymCatalog();
  const excluded = new Set(input.exclude ?? []);
  const pattern = catalog.find((e) => e.id === input.exerciseId)?.pattern;
  const gymKit = gymKitOf(input.equipment);
  const kit = new Set(gymKit.length ? gymKit : input.equipment);
  const fits = (e: GymExercise) =>
    !kit.size || (gymKit.length ? usable(e, kit) : kit.has(e.exercise.equipment));

  return catalog
    .filter(
      (e) =>
        !excluded.has(e.id) &&
        fitOf(e, input.level) > 0 &&
        (e.pattern === pattern || PATTERNS[e.pattern].slot === input.slot),
    )
    .map((e) => ({ e, fitsKit: fits(e), same: e.pattern === pattern }))
    .sort(
      (a, b) =>
        Number(b.fitsKit) - Number(a.fitsKit) ||
        Number(b.same) - Number(a.same) ||
        fitOf(b.e, input.level) - fitOf(a.e, input.level),
    )
    .slice(0, Math.min(60, Math.max(1, input.limit ?? 24)))
    .map(({ e, fitsKit }) => ({ ...e.exercise, fitsKit }));
}
