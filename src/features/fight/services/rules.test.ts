import { describe, expect, it } from "vitest";
import { createRng } from "@app-shared/utils";
import { TUNING } from "../consts/tuning";
import { advance, createInitialState } from "./rules";

const DT = 1 / 60;
const NONE: Fight.Input = { move: 0, attack: false };
const ATTACK: Fight.Input = { move: 0, attack: true };

function facing(distance: number): Fight.State {
  const state = createInitialState();
  state.player.x = 5 - distance / 2;
  state.bot.x = 5 + distance / 2;
  return state;
}

/** Her taraf, verilen adım numarasında bir kez saldırır. */
function run(
  state: Fight.State,
  steps: number,
  attackAt: Partial<Record<Fight.Side, number>>,
): Fight.State {
  let current = state;
  for (let i = 0; i < steps; i++) {
    const player = attackAt.player === i ? ATTACK : NONE;
    const bot = attackAt.bot === i ? ATTACK : NONE;
    current = advance(current, { player, bot }, DT);
  }
  return current;
}

describe("advance", () => {
  it.each(["player", "bot"] as const)("%s menzilde tek saldırıyla bir kez vurur", (side) => {
    const other = side === "player" ? "bot" : "player";
    const end = run(facing(1.5), 60, { [side]: 0 });
    expect(end[other].hp).toBe(TUNING.maxHp - TUNING.damage);
    expect(end[side].hp).toBe(TUNING.maxHp);
  });

  it("menzil dışında hasar vermez", () => {
    expect(run(facing(1.7), 60, { player: 0 }).bot.hp).toBe(TUNING.maxHp);
  });

  it("saldırı attack, recover, idle sırasını izler", () => {
    const phases = new Set<Fight.Phase>();
    let state = run(facing(3), 1, { player: 0 });
    for (let i = 0; i < 60; i++) {
      phases.add(state.player.phase);
      state = run(state, 1, {});
    }
    expect([...phases]).toEqual(["attack", "recover", "idle"]);
  });

  it.each([0, 7])("pencere içinde (%i adım fark) çarpışır, hasar yok, geri iter", (delay) => {
    let state = facing(1.5);
    let clashed = false;
    for (let i = 0; i < 60; i++) {
      const bot = i === delay ? ATTACK : NONE;
      state = advance(state, { player: i === 0 ? ATTACK : NONE, bot }, DT);
      clashed ||= state.player.phase === "clash" && state.bot.phase === "clash";
    }
    expect(clashed).toBe(true);
    expect([state.player.hp, state.bot.hp]).toEqual([TUNING.maxHp, TUNING.maxHp]);
    expect(state.bot.x - state.player.x).toBeCloseTo(1.5 + 2 * TUNING.clashPush);
  });

  it.each(["player", "bot"] as const)("pencere dışında erken başlayan (%s) vurur", (early) => {
    const late = early === "player" ? "bot" : "player";
    const end = run(facing(1.5), 60, { [early]: 0, [late]: 8 });
    expect(end[late].hp).toBe(TUNING.maxHp - TUNING.damage);
    expect(end[early].hp).toBe(TUNING.maxHp);
  });

  it("dört isabette ölüm; bittikten sonra durum değişmez", () => {
    let state = facing(1.5);
    for (let i = 0; i < 3; i++) state = run(state, 60, { player: 0 });
    expect(state.status).toBe("fighting");
    state = run(state, 60, { player: 0 });
    expect(state).toMatchObject({ status: "over", winner: "player" });
    expect(state.bot).toMatchObject({ hp: 0, phase: "dead" });
    expect(run(state, 10, { player: 0 })).toEqual(state);
  });

  it("rastgele girdide arena ve en az mesafe korunur, girdi durumu değişmez", () => {
    const rng = createRng(3);
    const pick = (): Fight.Input => ({
      move: (Math.floor(rng() * 3) - 1) as Fight.Input["move"],
      attack: rng() < 0.02,
    });
    for (let round = 0; round < 20; round++) {
      let state = createInitialState();
      let inputs = { player: pick(), bot: pick() };
      for (let i = 0; i < 1200; i++) {
        if (i % 20 === 0) inputs = { player: pick(), bot: pick() };
        const before = structuredClone(state);
        const next = advance(state, inputs, DT);
        expect(state).toEqual(before);
        state = next;
        expect(state.player.x).toBeGreaterThanOrEqual(TUNING.arenaMin);
        expect(state.bot.x).toBeLessThanOrEqual(TUNING.arenaMax);
        expect(state.bot.x - state.player.x).toBeGreaterThanOrEqual(TUNING.minDistance - 1e-9);
      }
    }
  });
});
