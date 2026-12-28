import { describe, expect, it } from "vitest";
import { createBot } from "./bot";
import { createInitialState } from "./rules";

function sequence(...values: number[]): () => number {
  let i = 0;
  return () => values[i++ % values.length]!;
}

function near(): Fight.State {
  const state = createInitialState();
  state.player.x = 5;
  state.bot.x = 6;
  return state;
}

describe("createBot", () => {
  it("menzil dışındayken oyuncuya yürür", () => {
    expect(createBot(sequence(0)).decide(0.1, createInitialState())).toEqual({
      move: -1,
      attack: false,
    });
  });

  it.each([
    [0.35, { move: 0, attack: true }],
    [0.62, { move: 1, attack: false }],
    [0.84, { move: 0, attack: false }],
  ])("menzilde zar %f kararı", (roll, expected) => {
    expect(createBot(sequence(0, roll)).decide(0.1, near())).toEqual(expected);
  });

  it("saldırı kararı tek adım sürer, reset beklemeyi sıfırlar", () => {
    const bot = createBot(sequence(0, 0.1));
    expect(bot.decide(0.05, near()).attack).toBe(true);
    expect(bot.decide(0.05, near()).attack).toBe(false);
    bot.reset();
    expect(bot.decide(0.05, near()).attack).toBe(true);
  });
});
