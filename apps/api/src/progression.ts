export interface LoggedSet {
  reps: number;
  weight: number;
}

export interface Target {
  sets: number;
  repsMin: number;
  repsMax: number;
}

export type Advice = "up" | "hold" | "down" | "reps";

export interface Suggestion {
  advice: Advice;
  weight: number;
  reps: number;
}

const MACHINES = new Set(["leverage machine", "cable", "smith machine"]);

export function stepOf(equipment: string, weight: number): number {
  if (equipment === "dumbbell") return 2;
  if (equipment === "sled machine") return 10;
  if (MACHINES.has(equipment)) return weight < 30 ? 2.5 : 5;
  return 2.5;
}

const roundTo = (value: number, step: number) => Math.round(value / step) * step;

export function suggest(
  last: LoggedSet[],
  target: Target,
  equipment: string,
  assisted = false,
): Suggestion | null {
  if (!last.length) return null;

  const weights = last.map((s) => s.weight);
  const working = assisted ? Math.min(...weights) : Math.max(...weights);
  const atWorking = last.filter((s) => s.weight === working).map((s) => s.reps);
  const worst = Math.min(...atWorking);

  if (working === 0) return { advice: "reps", weight: 0, reps: worst + 1 };

  const step = stepOf(equipment, working);
  const towardsHarder = assisted ? -step : step;

  if (atWorking.length >= target.sets && worst >= target.repsMax) {
    return {
      advice: "up",
      weight: Math.max(0, working + towardsHarder),
      reps: target.repsMin,
    };
  }

  const average = atWorking.reduce((a, b) => a + b, 0) / atWorking.length;
  if (average < target.repsMin) {
    const eased = assisted
      ? working + step
      : Math.min(working - step, roundTo(working * 0.9, step));
    if (eased > 0) return { advice: "down", weight: eased, reps: target.repsMin };
  }

  return {
    advice: "hold",
    weight: working,
    reps: Math.min(target.repsMax, Math.max(target.repsMin, worst + 1)),
  };
}
