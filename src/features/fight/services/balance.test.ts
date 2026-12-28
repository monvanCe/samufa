import { describe, expect, it } from "vitest";
import { TUNING } from "../consts/tuning";
import { createFight } from "./fight";

const DT = 1 / 60;
const SEEDS = Array.from({ length: 24 }, (_, i) => i + 1);
const MAX_STEPS = 60 * 120;

type Strategy = (state: Fight.State) => Fight.Input;

const IDLE: Strategy = () => ({ move: 0, attack: false });
const MASH: Strategy = () => ({ move: 0, attack: true });

/**
 * Botun hazırlığına (kılıç kalkarken geri çekil) ve boşluğuna (boşa vurunca ya da toparlanırken
 * yaklaşıp vur) göre oynar.
 */
const TIMED: Strategy = (state) => {
  const gap = state.bot.x - state.player.x;
  const botWindingUp = state.bot.phase === "attack" && state.bot.phaseTime < TUNING.hitTime - 0.02;
  if (botWindingUp) {
    return { move: gap <= TUNING.reach + 0.02 && state.player.x > 0.3 ? -1 : 0, attack: false };
  }
  if (state.bot.whiffed) {
    return gap <= TUNING.reach - 0.05 ? { move: 0, attack: true } : { move: 1, attack: false };
  }
  return { move: 0, attack: false };
};

function play(seed: number, strategy: Strategy, maxSeconds = Infinity): Fight.State {
  const fight = createFight(seed);
  const limit = Math.min(MAX_STEPS, Math.floor(maxSeconds / DT));
  for (let i = 0; i < limit && fight.getState().status === "fighting"; i++) {
    fight.step(DT, strategy(fight.getState()));
  }
  return fight.getState();
}

function winRate(strategy: Strategy): number {
  const wins = SEEDS.filter((seed) => play(seed, strategy).winner === "player").length;
  return wins / SEEDS.length;
}

describe("dövüş dengesi", () => {
  it("ölçüm en az 20 tohumla yapılır", () => {
    expect(SEEDS.length).toBeGreaterThanOrEqual(20);
  });

  it.each(SEEDS)("hareketsiz oyuncu ilk 10 saniyede ölmez (tohum %i)", (seed) => {
    const state = play(seed, IDLE, 10);
    expect(state.player.hp).toBeGreaterThan(0);
    expect(state.status).toBe("fighting");
  });

  it("durmadan saldırıya basan oyuncu dövüşlerin en çok %40'ını kazanır", () => {
    expect(winRate(MASH)).toBeLessThanOrEqual(0.4);
  });

  it("botun hazırlığına veya boşluğuna göre vuran oyuncu en az %60'ını kazanır", () => {
    expect(winRate(TIMED)).toBeGreaterThanOrEqual(0.6);
  });

  it("zamanlı oyun durmadan basmaktan açık farkla iyidir", () => {
    expect(winRate(TIMED) - winRate(MASH)).toBeGreaterThanOrEqual(0.4);
  });

  it("boşa giden saldırı uzun toparlanır ve bot bunu cezalandırır", () => {
    const fight = createFight(5);
    let whiffedRecover = 0;
    let punished = false;
    for (let i = 0; i < 60 * 6 && fight.getState().status === "fighting"; i++) {
      const before = fight.getState();
      fight.step(DT, MASH(before));
      const after = fight.getState();
      if (after.player.phase === "recover" && after.player.whiffed) {
        whiffedRecover = Math.max(whiffedRecover, after.player.phaseTime);
      }
      if (before.player.whiffed && after.player.hp < before.player.hp) {
        punished = true;
      }
    }
    expect(TUNING.whiffRecoverDuration).toBeGreaterThan(2 * TUNING.recoverDuration);
    expect(whiffedRecover).toBeGreaterThan(TUNING.recoverDuration);
    expect(punished).toBe(true);
  });
});
