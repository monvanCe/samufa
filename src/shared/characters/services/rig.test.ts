import { describe, expect, it } from "vitest";
import { GROUND_OFFSET_PX } from "../consts/geometry";
import { computeRig } from "./rig";
import { poseForPhase } from "./skeleton";

const TIMING: Characters.SkeletonTiming = {
  hitTime: 0.25,
  clashDuration: 0.3,
  recoverDuration: 0.35,
  whiffRecoverDuration: 0.9,
  hitStunDuration: 0.6,
};

const CASES: [Fight.Phase, number, boolean][] = [
  ["idle", 0, false],
  ["move", 0.1, true],
  ["move", 0.4, true],
  ["attack", 0.05, false],
  ["attack", 0.15, false],
  ["attack", 0.25, false],
  ["attack", 0.4, false],
  ["clash", 0.15, false],
  ["hit", 0, false],
  ["hit", 0.3, false],
  ["recover", 0, false],
  ["recover", 0.3, false],
  ["dead", 0, false],
];

function rigFor(
  phase: Fight.Phase,
  phaseTime: number,
  moving: boolean,
  facing: -1 | 1,
  scale = 1,
): Characters.Rig {
  const pose = poseForPhase({ phase, phaseTime, facing, moving, timing: TIMING });
  return computeRig({ x: 0, baseY: 0, scale, facing, pose });
}

function distanceToSegment(p: Characters.Point, a: Characters.Point, b: Characters.Point): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const t = Math.max(
    0,
    Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)),
  );
  return Math.hypot(p[0] - (a[0] + dx * t), p[1] - (a[1] + dy * t));
}

describe("computeRig", () => {
  it.each(CASES)(
    "%s %f: iki ayak da yere basar, baldır dikeye yakın (yatay uzanmaz)",
    (phase, time, moving) => {
      for (const facing of [-1, 1] as const) {
        const rig = rigFor(phase, time, moving, facing);
        for (const leg of rig.legs) {
          expect(leg.foot[1]).toBeGreaterThanOrEqual(GROUND_OFFSET_PX - 10.5);
          expect(leg.foot[1]).toBeLessThanOrEqual(GROUND_OFFSET_PX + 0.01);
          const shinDx = Math.abs(leg.foot[0] - leg.knee[0]);
          const shinDy = leg.foot[1] - leg.knee[1];
          if (phase !== "dead") {
            expect(shinDy).toBeGreaterThan(shinDx);
          }
          expect(shinDy).toBeGreaterThan(0);
        }
      }
    },
  );

  it.each(CASES)("%s %f: iki el de kabzanın üstünde", (phase, time, moving) => {
    for (const facing of [-1, 1] as const) {
      const rig = rigFor(phase, time, moving, facing);
      expect(distanceToSegment(rig.hand, rig.pommel, rig.base)).toBeLessThan(0.5);
      expect(distanceToSegment(rig.rearHand, rig.pommel, rig.base)).toBeLessThan(0.5);
      expect(
        Math.hypot(rig.hand[0] - rig.rearHand[0], rig.hand[1] - rig.rearHand[1]),
      ).toBeGreaterThan(4);
    }
  });

  it("ölçek ve yön, geometriyi orantılı taşır", () => {
    const a = rigFor("attack", 0.25, false, 1, 1);
    const b = rigFor("attack", 0.25, false, 1, 2);
    expect(b.tip[0]).toBeCloseTo(a.tip[0] * 2);
    expect(b.groundY).toBeCloseTo(a.groundY * 2);
    const mirrored = rigFor("attack", 0.25, false, -1, 1);
    expect(mirrored.tip[0]).toBeCloseTo(-a.tip[0]);
    expect(mirrored.tip[1]).toBeCloseTo(a.tip[1]);
  });
});
