import { clamp, lerp } from "@app-shared/utils";

const GUARD: Characters.PoseParams = {
  crouch: 22,
  lean: 0.2,
  swordAngle: -0.7,
  handX: 36,
  handY: 0,
  frontFootX: 44,
  frontFootY: 0,
  backFootX: -42,
  backFootY: 0,
  spin: 0,
};

function ease(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function attackBlend(phaseTime: number, hitTime: number): number {
  const u = clamp(phaseTime / hitTime, 0, 1);
  if (u < 0.2) {
    return -0.12 * Math.sin(u * 5 * Math.PI);
  }
  const v = Math.max(0, (u - 0.2) / 0.8);
  return v ** 2.2;
}

const ATTACK_POSE: Characters.PoseParams = {
  crouch: 34,
  lean: 0.55,
  swordAngle: -0.15,
  handX: 52,
  handY: 14,
  frontFootX: 66,
  frontFootY: 0,
  backFootX: -52,
  backFootY: 0,
  spin: 0,
};

const WIND_POSE: Characters.PoseParams = {
  crouch: 20,
  lean: -0.3,
  swordAngle: -2.8,
  handX: -14,
  handY: -44,
  frontFootX: 36,
  frontFootY: 0,
  backFootX: -50,
  backFootY: 0,
  spin: 0,
};

const HIT_POSE: Characters.PoseParams = {
  crouch: 34,
  lean: -0.5,
  swordAngle: 1.9,
  handX: -8,
  handY: 12,
  frontFootX: 40,
  frontFootY: -4,
  backFootX: -38,
  backFootY: 0,
  spin: 0,
};

const DEAD_POSE: Characters.PoseParams = {
  crouch: 70,
  lean: 0.9,
  swordAngle: 2.6,
  handX: 6,
  handY: 20,
  frontFootX: 26,
  frontFootY: 0,
  backFootX: -20,
  backFootY: 0,
  spin: 0,
};

const MOVE_POSE: Characters.PoseParams = {
  crouch: 28,
  lean: 0.35,
  swordAngle: -0.4,
  handX: 40,
  handY: 4,
  frontFootX: 56,
  frontFootY: -4,
  backFootX: -58,
  backFootY: -8,
  spin: 0,
};

function lerpPose(
  a: Characters.PoseParams,
  b: Characters.PoseParams,
  t: number,
): Characters.PoseParams {
  const e = ease(clamp(t, 0, 1));
  return {
    crouch: lerp(a.crouch, b.crouch, e),
    lean: lerp(a.lean, b.lean, e),
    swordAngle: lerp(a.swordAngle, b.swordAngle, e),
    handX: lerp(a.handX, b.handX, e),
    handY: lerp(a.handY, b.handY, e),
    frontFootX: lerp(a.frontFootX, b.frontFootX, e),
    frontFootY: lerp(a.frontFootY, b.frontFootY, e),
    backFootX: lerp(a.backFootX, b.backFootX, e),
    backFootY: lerp(a.backFootY, b.backFootY, e),
    spin: lerp(a.spin, b.spin, e),
  };
}

export function poseForPhase(input: Characters.SkeletonInput): Characters.PoseParams {
  const { phase, phaseTime, moving, timing } = input;
  if (phase === "dead") {
    return DEAD_POSE;
  }
  if (phase === "move" || (phase === "idle" && moving)) {
    const bob = Math.sin(phaseTime * 12) * 2;
    const move = { ...MOVE_POSE, crouch: MOVE_POSE.crouch + bob };
    return lerpPose(GUARD, move, 0.65);
  }
  if (phase === "attack") {
    const blend = attackBlend(phaseTime, timing.hitTime);
    const prep = lerpPose(GUARD, WIND_POSE, Math.min(1, phaseTime / 0.12));
    const strike = lerpPose(WIND_POSE, ATTACK_POSE, blend);
    return phaseTime < 0.12 ? prep : strike;
  }
  if (phase === "clash") {
    return lerpPose(GUARD, HIT_POSE, clamp(phaseTime / timing.clashDuration, 0, 1));
  }
  if (phase === "hit") {
    return lerpPose(HIT_POSE, GUARD, clamp(phaseTime / timing.hitStunDuration, 0, 1));
  }
  if (phase === "recover") {
    const duration = input.whiffed ? timing.whiffRecoverDuration : timing.recoverDuration;
    return lerpPose(ATTACK_POSE, GUARD, clamp(phaseTime / duration, 0, 1));
  }
  return GUARD;
}

/** İki kemikli eklem: a→b arasında sabit uzunluk ve büküm. */
export function joint(
  a: Characters.Point,
  b: Characters.Point,
  length: number,
  bend: number,
): Characters.Point {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const q = Math.hypot(dx, dy) || 1;
  const h = Math.sqrt(Math.max(0, length * length - (q * q) / 4));
  return [a[0] + dx / 2 - (dy / q) * h * bend, a[1] + dy / 2 + (dx / q) * h * bend];
}

/** Bilek kilitli: kılıç ön kol hizasından en fazla ~45° sapar. */
export function lockedSwordAngle(forearmAngle: number, desired: number, facing: -1 | 1): number {
  const want = Math.atan2(Math.sin(desired), Math.cos(desired) * facing);
  const delta = Math.atan2(Math.sin(want - forearmAngle), Math.cos(want - forearmAngle));
  return forearmAngle + clamp(delta, -0.8, 0.8);
}
