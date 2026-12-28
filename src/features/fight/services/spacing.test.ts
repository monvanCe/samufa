import { describe, expect, it } from "vitest";
import { computeRig, PX_PER_UNIT, poseForPhase } from "@shared/characters";
import { TUNING } from "../consts/tuning";
import { createFight } from "./fight";

const TIMING: Characters.SkeletonTiming = {
  hitTime: TUNING.hitTime,
  clashDuration: TUNING.clashDuration,
  recoverDuration: TUNING.recoverDuration,
  whiffRecoverDuration: TUNING.whiffRecoverDuration,
  hitStunDuration: TUNING.hitStunDuration,
};

interface Posture {
  label: string;
  phase: Fight.Phase;
  time: number;
  moving: boolean;
}

const POSTURES: Posture[] = [
  { label: "idle", phase: "idle", time: 0, moving: false },
  { label: "move", phase: "move", time: 0.2, moving: true },
  { label: "attack 0.05", phase: "attack", time: 0.05, moving: false },
  { label: "attack 0.15", phase: "attack", time: 0.15, moving: false },
  { label: "attack hit", phase: "attack", time: TUNING.hitTime, moving: false },
  { label: "attack end", phase: "attack", time: TUNING.attackDuration, moving: false },
  { label: "clash", phase: "clash", time: 0.1, moving: false },
  { label: "hit", phase: "hit", time: 0.2, moving: false },
  { label: "recover", phase: "recover", time: 0.1, moving: false },
];

function rig(p: Posture, x: number, facing: -1 | 1): Characters.Rig {
  const pose = poseForPhase({
    phase: p.phase,
    phaseTime: p.time,
    facing,
    moving: p.moving,
    timing: TIMING,
  });
  return computeRig({ x, baseY: 0, scale: 1, facing, pose });
}

function xRange(points: readonly Characters.Point[]): [number, number] {
  const xs = points.map((p) => p[0]);
  return [Math.min(...xs), Math.max(...xs)];
}

const isStrikeMoment = (p: Posture): boolean => p.phase === "attack" && p.time >= TUNING.hitTime;

describe("dövüşçü mesafesi", () => {
  it("en az mesafede gövdeler (omuz-kalça dörtgeni) hiçbir duruş çiftinde üst üste binmez", () => {
    const d = TUNING.minDistance * PX_PER_UNIT;
    for (const a of POSTURES) {
      for (const b of POSTURES) {
        if (isStrikeMoment(a) && isStrikeMoment(b)) continue;
        const [, playerMax] = xRange(rig(a, 0, 1).torso);
        const [botMin] = xRange(rig(b, d, -1).torso);
        expect(botMin, `${a.label} / ${b.label}`).toBeGreaterThan(playerMax);
      }
    }
  });

  it("menzilin sonunda vuruş anındaki kılıç ucu rakibin gövdesine değer", () => {
    const d = TUNING.reach * PX_PER_UNIT;
    const strike = POSTURES.find((p) => p.label === "attack hit")!;
    for (const defender of POSTURES.filter((p) =>
      ["idle", "move", "hit", "recover"].includes(p.phase),
    )) {
      const attacker = rig(strike, 0, 1);
      const target = rig(defender, d, -1);
      const [minX, maxX] = xRange(target.torso);
      const ys = target.torso.map((p) => p[1]);
      expect(attacker.tip[0], defender.label).toBeGreaterThanOrEqual(minX);
      expect(attacker.tip[0], defender.label).toBeLessThanOrEqual(maxX);
      expect(attacker.tip[1], defender.label).toBeGreaterThanOrEqual(Math.min(...ys));
      expect(attacker.tip[1], defender.label).toBeLessThanOrEqual(Math.max(...ys));
    }
  });

  it("minDistance reach'ten küçük, bot menzile girince durur ve gövdeler arası mesafe korunur", () => {
    expect(TUNING.minDistance).toBeLessThan(TUNING.reach);
    for (const seed of [1, 2, 3]) {
      const fight = createFight(seed);
      for (let i = 0; i < 60 * 3; i++) {
        fight.step(1 / 60, { move: 0, attack: false });
        const s = fight.getState();
        if (s.bot.phase !== "idle" && s.bot.phase !== "move") break;
      }
      const s = fight.getState();
      const gap = s.bot.x - s.player.x;
      expect(gap).toBeLessThanOrEqual(TUNING.reach);
      expect(gap).toBeGreaterThanOrEqual(TUNING.minDistance);
    }
  });
});
