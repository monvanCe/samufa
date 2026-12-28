import { describe, expect, it } from "vitest";
import { TUNING } from "../consts/tuning";
import { createBot } from "./bot";
import { createInitialState } from "./rules";

function sequence(...values: number[]): () => number {
  let i = 0;
  return () => values[i++ % values.length]!;
}

function near(gap = 1.5): Fight.State {
  const state = createInitialState();
  state.player.x = 5;
  state.bot.x = 5 + gap;
  return state;
}

describe("createBot", () => {
  it("menzil dışındayken oyuncuya yürür", () => {
    expect(createBot(sequence(0)).decide(0.1, createInitialState())).toEqual({
      move: -1,
      attack: false,
    });
  });

  it("menzile girince yürümeyi bırakır (vuruş menzilinde durur)", () => {
    const bot = createBot(sequence(0, 0.9));
    const state = near(TUNING.reach - TUNING.botApproachMargin + 0.05);
    expect(bot.decide(0.016, state).move).toBe(-1);
    state.bot.x -= 0.1;
    expect(bot.decide(0.016, state)).toEqual({ move: 0, attack: false });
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

  it("meşgulken (saldırı, vurulma, toparlanma) girdi vermez", () => {
    const bot = createBot(sequence(0, 0.1));
    for (const phase of ["attack", "hit", "recover", "clash"] as const) {
      const state = near();
      state.bot.phase = phase;
      expect(bot.decide(0.1, state)).toEqual({ move: 0, attack: false });
    }
  });

  it("rakip boşa vurunca kısa bir tepki süresinden sonra cezalandırır", () => {
    const bot = createBot(sequence(0, ...Array<number>(20).fill(0.99)));
    const state = near();
    state.player.phase = "recover";
    state.player.whiffed = true;
    const results = [0.11, 0.11, 0.11].map((dt) => bot.decide(dt, state).attack);
    expect(results).toEqual([false, false, true]);
  });

  it("rakip boşa vurmadıysa cezalandırma tepkisi başlamaz", () => {
    const bot = createBot(sequence(0, 0.99));
    const state = near();
    state.player.phase = "recover";
    for (let i = 0; i < 5; i++) {
      expect(bot.decide(0.11, state).attack).toBe(false);
    }
  });

  it("rakibin saldırı hazırlığını görünce (olasılıkla) geri çekilir", () => {
    const state = near(1.8);
    state.player.phase = "attack";
    state.player.phaseTime = 0.02;

    const dodging = createBot(sequence(0, 0));
    const moves = [0.05, 0.05, 0.05].map((dt) => dodging.decide(dt, state).move);
    expect(moves).toEqual([0, 0, 1]);

    const staying = createBot(sequence(0.95, 0.99));
    for (let i = 0; i < 4; i++) {
      expect(staying.decide(0.05, state).move).not.toBe(1);
    }
  });

  it("her saldırı hazırlığı için yalnızca bir kez geri çekilme zarı atar", () => {
    let rolls = 0;
    const bot = createBot(() => {
      rolls++;
      return 0.95;
    });
    const state = near(1.8);
    state.player.phase = "attack";
    state.player.phaseTime = 0.02;
    bot.decide(0.016, state);
    const afterFirst = rolls;
    state.player.phaseTime = 0.05;
    bot.decide(0.016, state);
    expect(rolls).toBeGreaterThanOrEqual(afterFirst);
    state.player.phase = "idle";
    bot.decide(0.016, state);
    state.player.phase = "attack";
    state.player.phaseTime = 0.02;
    const before = rolls;
    bot.decide(0.016, state);
    expect(rolls).toBeGreaterThan(before);
  });
});
