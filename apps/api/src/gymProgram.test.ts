import { before, describe, it } from "node:test";
import assert from "node:assert/strict";

import { prisma } from "./db.js";
import { GYM_ENTRIES, PATTERNS } from "./gymCatalog.js";
import { GOALS, LEVELS } from "./generator.js";
import {
  estimateMinutes,
  generateGymRoutine,
  gymAlternatives,
  SESSION_MINUTES,
  type GymInput,
} from "./gymProgram.js";

const base: GymInput = {
  goal: "hypertrophy",
  level: "beginner",
  daysPerWeek: 4,
  equipment: [],
  minutes: 60,
};

const entryOf = new Map(GYM_ENTRIES.map((e) => [e.id, e]));

before(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (prisma as any).exercise = {
    findMany: async () =>
      GYM_ENTRIES.map((e) => ({
        id: e.id,
        name: e.id,
        target: PATTERNS[e.pattern].slot,
        equipment: "test",
        bodyPart: "test",
        secondaryMuscles: [],
        gifUrl: "",
        image: "",
      })),
  };
});

describe("gym catalog", () => {
  it("uses known patterns, and every pattern has something for every level", () => {
    for (const e of GYM_ENTRIES) assert.ok(PATTERNS[e.pattern], `${e.id}: ${e.pattern}`);
    for (const pattern of Object.keys(PATTERNS)) {
      for (const level of [0, 1, 2]) {
        assert.ok(
          GYM_ENTRIES.some((e) => e.pattern === pattern && e.fit[level] > 0),
          `${pattern} vacío en el nivel ${level}`,
        );
      }
    }
  });
});

describe("gym routine", () => {
  it("fits the time asked for, for every goal, level and frequency", async () => {
    for (const goal of GOALS)
      for (const level of LEVELS)
        for (const minutes of SESSION_MINUTES)
          for (const daysPerWeek of [2, 3, 4, 5, 6]) {
            const r = await generateGymRoutine({ ...base, goal, level, minutes, daysPerWeek });
            assert.equal(r.days.length, daysPerWeek);
            assert.deepEqual(r.missing, []);
            for (const day of r.days) {
              const total = estimateMinutes(day.exercises);
              const id = `${goal} ${level} ${minutes} ${daysPerWeek} ${day.label}: ${total}`;
              assert.ok(total <= minutes + 3, id);
              assert.ok(day.exercises.length >= 3, id);
              assert.ok(day.exercises.every((e) => e.slot === "cardio" || e.sets >= 2), id);
              const ids = day.exercises.map((e) => e.exercise.id);
              assert.equal(new Set(ids).size, ids.length, id);
            }
          }
  });

  it("never leaves the equipment that was ticked", async () => {
    const kits = [
      ["gym:dumbbells"],
      ["gym:barbell"],
      ["gym:leg-press", "gym:chest-press", "gym:lat-pulldown", "gym:cable"],
    ];
    for (const equipment of kits)
      for (const level of LEVELS) {
        const r = await generateGymRoutine({ ...base, level, equipment });
        for (const day of r.days) {
          assert.ok(day.exercises.length >= 3);
          for (const e of day.exercises) {
            const needs = entryOf.get(e.exercise.id)!.kit;
            assert.ok(needs.every((k) => equipment.includes(k)), `${e.exercise.id}: ${needs}`);
          }
        }
      }
  });

  it("reports the muscles the equipment cannot train", async () => {
    const r = await generateGymRoutine({ ...base, equipment: ["gym:leg-press"] });
    assert.ok(r.missing.includes("lats"));
    assert.ok(!r.missing.includes("quads"));
  });

  it("only gives an exercise to the levels it suits", async () => {
    for (const level of LEVELS) {
      const index = LEVELS.indexOf(level);
      for (let i = 0; i < 20; i++) {
        const r = await generateGymRoutine({ ...base, level, daysPerWeek: 6 });
        for (const e of r.days.flatMap((d) => d.exercises))
          assert.ok(entryOf.get(e.exercise.id)!.fit[index] > 0, `${level}: ${e.exercise.id}`);
      }
    }
  });

  it("repeats the main lift of a pattern through the week", async () => {
    const r = await generateGymRoutine({ ...base, daysPerWeek: 6 });
    assert.deepEqual(
      r.days[0].exercises.map((e) => e.exercise.id),
      r.days[3].exercises.map((e) => e.exercise.id),
    );
  });

  it("puts heavy work first and cardio last", async () => {
    const r = await generateGymRoutine({ ...base, goal: "fatloss" });
    for (const day of r.days) {
      assert.equal(day.exercises.at(-1)!.slot, "cardio");
      assert.ok(PATTERNS[entryOf.get(day.exercises[0].exercise.id)!.pattern].compound);
    }
  });
});

describe("gym alternatives", () => {
  it("offers the same movement first, and what the gym has before the rest", async () => {
    const items = await gymAlternatives({
      exerciseId: "0739",
      slot: "quads",
      level: "beginner",
      equipment: ["gym:leg-press", "gym:smith", "gym:leg-extension"],
      exclude: ["0739"],
    });
    assert.equal(items[0].id, "0770");
    assert.ok(!items.some((i) => i.id === "0739"));
    const firstMissing = items.findIndex((i) => !i.fitsKit);
    assert.ok(firstMissing > 0);
    assert.ok(items.slice(firstMissing).every((i) => !i.fitsKit));
  });
});
