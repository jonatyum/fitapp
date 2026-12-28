import { readFileSync } from "node:fs";
import { prisma } from "./db.js";
import type { PoolExercise } from "./generator.js";

interface PatternSpec {
  slot: string;
  compound: boolean;
  instead: Pattern[];
}

export type Pattern =
  | "knee"
  | "leg-extension"
  | "hinge"
  | "leg-curl"
  | "glute"
  | "abduction"
  | "adduction"
  | "calf"
  | "chest-press"
  | "incline-press"
  | "fly"
  | "shoulder-press"
  | "lateral-raise"
  | "rear-delt"
  | "pulldown"
  | "row"
  | "curl"
  | "triceps"
  | "abs"
  | "obliques"
  | "lower-back"
  | "cardio";

export const PATTERNS: Record<Pattern, PatternSpec> = {
  knee: { slot: "quads", compound: true, instead: ["leg-extension"] },
  "leg-extension": { slot: "quads", compound: false, instead: ["knee"] },
  hinge: { slot: "hamstrings", compound: true, instead: ["leg-curl", "glute"] },
  "leg-curl": { slot: "hamstrings", compound: false, instead: ["hinge"] },
  glute: { slot: "glutes", compound: true, instead: ["hinge"] },
  abduction: { slot: "abductors", compound: false, instead: ["glute"] },
  adduction: { slot: "adductors", compound: false, instead: [] },
  calf: { slot: "calves", compound: false, instead: [] },
  "chest-press": { slot: "chest", compound: true, instead: ["incline-press", "fly"] },
  "incline-press": { slot: "chest", compound: true, instead: ["chest-press"] },
  fly: { slot: "chest", compound: false, instead: ["incline-press", "chest-press"] },
  "shoulder-press": { slot: "shoulders", compound: true, instead: ["lateral-raise"] },
  "lateral-raise": { slot: "shoulders", compound: false, instead: ["shoulder-press"] },
  "rear-delt": { slot: "shoulders", compound: false, instead: ["row"] },
  pulldown: { slot: "lats", compound: true, instead: ["row"] },
  row: { slot: "upper back", compound: true, instead: ["pulldown"] },
  curl: { slot: "biceps", compound: false, instead: [] },
  triceps: { slot: "triceps", compound: false, instead: [] },
  abs: { slot: "abs", compound: false, instead: ["obliques"] },
  obliques: { slot: "obliques", compound: false, instead: ["abs"] },
  "lower-back": { slot: "spine", compound: false, instead: ["abs"] },
  cardio: { slot: "cardio", compound: false, instead: [] },
};

export interface GymEntry {
  id: string;
  pattern: Pattern;
  kit: string[];
  fit: [beginner: number, intermediate: number, advanced: number];
}

export const GYM_ENTRIES = (
  JSON.parse(readFileSync(new URL("../data/gym-exercises.json", import.meta.url), "utf-8")) as {
    exercises: GymEntry[];
  }
).exercises;

export const GYM_IDS = GYM_ENTRIES.map((e) => e.id);

const KIT_IDS = new Set(GYM_ENTRIES.flatMap((e) => e.kit));
const ASSISTED_KIT = "gym:assisted";
const ASSISTED_IDS = new Set(
  GYM_ENTRIES.filter((e) => e.kit.includes(ASSISTED_KIT)).map((e) => e.id),
);

export const isAssisted = (exerciseId: string) => ASSISTED_IDS.has(exerciseId);

export const gymKitOf = (equipment: string[]) => equipment.filter((id) => KIT_IDS.has(id));

export interface GymExercise extends GymEntry {
  exercise: PoolExercise;
}

let cache: GymExercise[] | null = null;

export async function loadGymCatalog(): Promise<GymExercise[]> {
  if (cache) return cache;
  const rows: PoolExercise[] = await prisma.exercise.findMany({
    where: { id: { in: GYM_IDS } },
    select: {
      id: true,
      name: true,
      target: true,
      equipment: true,
      bodyPart: true,
      secondaryMuscles: true,
      gifUrl: true,
      image: true,
      primaryMuscle: true,
      primaryScore: true,
    },
  });
  const byId = new Map(rows.map((r) => [r.id, r]));
  const catalog = GYM_ENTRIES.flatMap((entry) => {
    const exercise = byId.get(entry.id);
    return exercise ? [{ ...entry, exercise }] : [];
  });
  if (catalog.length) cache = catalog;
  return catalog;
}
