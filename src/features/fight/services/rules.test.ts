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
    expect(run(facing(TUNING.reach + 0.1), 60, { player: 0 }).bot.hp).toBe(TUNING.maxHp);
  });

  it("menzil sınırında (reach) vurur", () => {
    expect(run(facing(TUNING.reach), 60, { player: 0 }).bot.hp).toBe(TUNING.maxHp - TUNING.damage);
  });

  it("saldırı attack, recover, idle sırasını izler", () => {
    const phases = new Set<Fight.Phase>();
    let state = run(facing(3), 1, { player: 0 });
    for (let i = 0; i < 120; i++) {
      phases.add(state.player.phase);
      state = run(state, 1, {});
    }
    expect([...phases]).toEqual(["attack", "recover", "idle"]);
  });

  /** Verilen fazda kalınan süre (saniye). */
  function phaseSeconds(start: Fight.State, side: Fight.Side, phase: Fight.Phase): number {
    let state = start;
    let steps = 0;
    for (let i = 0; i < 300; i++) {
      state = advance(state, { player: NONE, bot: NONE }, DT);
      if (state[side].phase === phase) steps++;
      else if (steps > 0) break;
    }
    return steps * DT;
  }

  it("boşa giden saldırı uzun toparlanır, isabet eden normal toparlanır", () => {
    const whiff = run(facing(TUNING.reach + 0.5), 25, { player: 0 });
    expect(whiff.player.phase).toBe("attack");
    expect(whiff.player.whiffed).toBe(true);
    const afterAttack = run(whiff, 5, {});
    expect(afterAttack.player).toMatchObject({ phase: "recover", whiffed: true });
    expect(phaseSeconds(afterAttack, "player", "recover")).toBeGreaterThanOrEqual(
      TUNING.whiffRecoverDuration - 0.1,
    );

    const connect = run(facing(1.5), 25, { player: 0 });
    expect(connect.player.whiffed).toBe(false);
    const connected = run(connect, 5, {});
    expect(connected.player).toMatchObject({ phase: "recover", whiffed: false });
    expect(phaseSeconds(connected, "player", "recover")).toBeLessThan(TUNING.recoverDuration + 0.1);
  });

  it("vurulan taraf, saldırgandan daha uzun süre hit fazında kalır", () => {
    const hit = run(facing(1.5), 16, { player: 0 });
    expect(hit.bot.phase).toBe("hit");
    expect(hit.bot.hp).toBe(TUNING.maxHp - TUNING.damage);
    expect(phaseSeconds(hit, "bot", "hit")).toBeGreaterThanOrEqual(TUNING.hitStunDuration - 0.05);
    expect(TUNING.hitStunDuration).toBeGreaterThan(
      TUNING.attackDuration - TUNING.hitTime + TUNING.recoverDuration,
    );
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

  it("canı bitiren isabette ölüm; bittikten sonra durum değişmez", () => {
    const hitsToKill = Math.ceil(TUNING.maxHp / TUNING.damage);
    let state = facing(1.5);
    for (let i = 0; i < hitsToKill - 1; i++) state = run(state, 60, { player: 0 });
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
