import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { funnelOf } from "./metrics.js";
import { suggest } from "./progression.js";

const target = { sets: 3, repsMin: 8, repsMax: 12 };
const sets = (weight: number, ...reps: number[]) => reps.map((r) => ({ reps: r, weight }));

describe("weight suggestion", () => {
  it("has nothing to say without history", () => {
    assert.equal(suggest([], target, "barbell"), null);
  });

  it("goes up only when every set reached the top of the range", () => {
    assert.deepEqual(suggest(sets(40, 12, 12, 12), target, "barbell"), {
      advice: "up",
      weight: 42.5,
      reps: 8,
    });
    assert.equal(suggest(sets(40, 12, 12, 11), target, "barbell")!.advice, "hold");
    assert.equal(suggest(sets(40, 12, 12), target, "barbell")!.advice, "hold");
  });

  it("asks for one more rep at the same weight", () => {
    assert.deepEqual(suggest(sets(40, 10, 9, 9), target, "barbell"), {
      advice: "hold",
      weight: 40,
      reps: 10,
    });
  });

  it("backs off when the range is out of reach", () => {
    assert.deepEqual(suggest(sets(60, 6, 5, 5), target, "barbell"), {
      advice: "down",
      weight: 55,
      reps: 8,
    });
  });

  it("ignores warm-up sets", () => {
    const mixed = [...sets(20, 12), ...sets(40, 12, 12, 12)];
    assert.equal(suggest(mixed, target, "barbell")!.weight, 42.5);
  });

  it("asks for reps when there is no load", () => {
    assert.deepEqual(suggest(sets(0, 10, 9), target, "body weight"), {
      advice: "reps",
      weight: 0,
      reps: 10,
    });
  });

  it("lowers the help on assisted machines", () => {
    assert.equal(suggest(sets(40, 12, 12, 12), target, "leverage machine", true)!.weight, 35);
    assert.equal(suggest(sets(40, 5, 5, 5), target, "leverage machine", true)!.weight, 45);
  });
});

describe("usage funnel", () => {
  it("only measures return on people who had time to return", () => {
    const now = new Date("2026-03-01T12:00:00Z");
    const day = (n: number) => new Date(now.getTime() - n * 24 * 60 * 60 * 1000);
    const steps = funnelOf(
      [
        { routines: 0, finishedAt: [] },
        { routines: 1, finishedAt: [] },
        { routines: 1, finishedAt: [day(1)] },
        { routines: 1, finishedAt: [day(40), day(39)] },
        { routines: 1, finishedAt: [day(40), day(30), day(15)] },
      ],
      now,
    );
    assert.deepEqual(
      steps.map((s) => [s.id, s.count, s.of]),
      [
        ["accounts", 5, 5],
        ["plan", 4, 5],
        ["first", 3, 5],
        ["second", 2, 5],
        ["returned", 1, 2],
        ["fourthWeek", 1, 2],
      ],
    );
  });
});
