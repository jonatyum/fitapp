import type { ExercisePreview, Level, Place, Prescription, Routine } from "./types";

export interface DraftRow {
  reps: string;
  weight: string;
  done: boolean;
}

export interface DraftEntry extends Prescription {
  slot: string;
  exercise: ExercisePreview;
  rows: DraftRow[];
}

export interface WorkoutDraft {
  userId: string;
  sessionId: string | null;
  dayId: string;
  label: string;
  level: Level;
  equipment: string[];
  place: Place | null;
  startedAt: number;
  restEndsAt: number | null;
  notes: string;
  entries: DraftEntry[];
}

const KEY = "fitapp:workout";
const STALE_MS = 24 * 60 * 60 * 1000;

let memory: WorkoutDraft | null = null;

export const hasProgress = (draft: WorkoutDraft) =>
  draft.entries.some((e) => e.rows.some((r) => r.done));

export const emptyRows = (e: Prescription, count = e.sets): DraftRow[] =>
  Array.from({ length: count }, () => ({ reps: String(e.repsMin), weight: "", done: false }));

const previewOf = (e: ExercisePreview): ExercisePreview => ({
  id: e.id,
  name: e.name,
  bodyPart: e.bodyPart,
  equipment: e.equipment,
  target: e.target,
  primaryMuscle: e.primaryMuscle,
  secondaryMuscles: e.secondaryMuscles,
  image: e.image,
  gifUrl: e.gifUrl,
});

export function createDraft(userId: string, routine: Routine, dayIndex: number): WorkoutDraft {
  const day = routine.days[dayIndex];
  return {
    userId,
    sessionId: null,
    dayId: day.id,
    label: day.label,
    level: routine.level,
    equipment: routine.equipment,
    place: routine.place,
    startedAt: Date.now(),
    restEndsAt: null,
    notes: "",
    entries: day.exercises.map((e) => ({
      slot: e.slot,
      sets: e.sets,
      repsMin: e.repsMin,
      repsMax: e.repsMax,
      restSec: e.restSec,
      exercise: previewOf(e.exercise),
      rows: emptyRows(e),
    })),
  };
}

export function writeDraft(draft: WorkoutDraft) {
  memory = draft;
  try {
    localStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    return;
  }
}

export function clearDraft() {
  memory = null;
  try {
    localStorage.removeItem(KEY);
  } catch {
    return;
  }
}

function load(): WorkoutDraft | null {
  if (memory) return memory;
  try {
    memory = JSON.parse(localStorage.getItem(KEY) ?? "null") as WorkoutDraft | null;
  } catch {
    memory = null;
  }
  return memory;
}

export function readDraft(userId: string): WorkoutDraft | null {
  const draft = load();
  if (!draft || draft.userId !== userId || !Array.isArray(draft.entries)) return null;
  const stale = Date.now() - draft.startedAt > STALE_MS && !hasProgress(draft);
  return stale ? null : draft;
}
