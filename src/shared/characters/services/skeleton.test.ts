import { describe, expect, it } from "vitest";
import { joint, lockedSwordAngle, poseForPhase } from "./skeleton";

const TIMING: Characters.SkeletonTiming = {
  hitTime: 0.25,
  clashDuration: 0.3,
  recoverDuration: 0.35,
  whiffRecoverDuration: 0.9,
  hitStunDuration: 0.6,
};

describe("skeleton", () => {
  it("joint iki nokta arasında orta eklem üretir", () => {
    const mid = joint([0, 0], [100, 0], 60, 1);
    expect(mid[0]).toBeCloseTo(50, 0);
    expect(mid[1]).not.toBe(0);
  });

  it("bilek açısı sınırlı kalır", () => {
    const fore = 0;
    const locked = lockedSwordAngle(fore, 2, 1);
    expect(locked).toBeLessThanOrEqual(fore + 0.81);
    expect(locked).toBeGreaterThanOrEqual(fore - 0.81);
  });

  it("attack fazında vuruş anına doğru kılıç öne gelir", () => {
    const early = poseForPhase({
      phase: "attack",
      phaseTime: 0.05,
      facing: 1,
      moving: false,
      timing: TIMING,
    });
    const hit = poseForPhase({
      phase: "attack",
      phaseTime: 0.25,
      facing: 1,
      moving: false,
      timing: TIMING,
    });
    expect(hit.handX).toBeGreaterThan(early.handX);
    expect(hit.swordAngle).toBeGreaterThan(early.swordAngle);
  });
});
