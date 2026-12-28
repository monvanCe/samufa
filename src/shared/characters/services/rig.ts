import { clamp } from "@app-shared/utils";
import {
  GROUND_OFFSET_PX,
  MAX_FOOT_LIFT_PX,
  SWORD_REACH_PX,
  TORSO_HALF_WIDTH_PX,
} from "../consts/geometry";
import { joint, lockedSwordAngle } from "./skeleton";

const HILT_BACK_PX = 14;
const ANKLE_HEIGHT_PX = 6;
/** Uyluk ve baldır uzunluğu. */
const LEG_BONE_PX = 52;
/** Dizin kalça-bilek hattından sapabileceği en fazla mesafe; çömelince artar. */
const KNEE_BEND_PX = 9;

function add(a: Characters.Point, dx: number, dy: number): Characters.Point {
  return [a[0] + dx, a[1] + dy];
}

/** Pozdan eklem noktalarını üretir; çizim ve geometri testleri aynı hesabı kullanır. */
export function computeRig(input: Characters.RigInput): Characters.Rig {
  const { x, baseY, scale: S, facing: f, pose } = input;
  const groundY = baseY + GROUND_OFFSET_PX * S;

  const hip: Characters.Point = [x, baseY + (pose.crouch - 20) * S];
  const shoulder: Characters.Point = [
    hip[0] + Math.sin(pose.lean) * 62 * f * S,
    hip[1] - Math.cos(pose.lean) * 62 * S,
  ];

  const rx = pose.handX * f * S;
  const ry = (pose.handY + 8) * S;
  const rl = Math.hypot(rx, ry) || 1;
  const q = clamp(rl, 34 * S, 69 * S) / rl;
  const hand: Characters.Point = [shoulder[0] + rx * q, shoulder[1] + 4 * S + ry * q];
  const frontRoot = add(shoulder, 5 * f * S, 4 * S);
  const rearRoot = add(shoulder, -7 * f * S, 4 * S);
  const elbow = joint(frontRoot, hand, 36 * S, f);

  const fore = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
  const ang = lockedSwordAngle(fore, pose.swordAngle, f);
  const dir: Characters.Point = [Math.cos(ang), Math.sin(ang)];
  const base = add(hand, dir[0] * 10 * S, dir[1] * 10 * S);
  const tip = add(hand, dir[0] * SWORD_REACH_PX * S, dir[1] * SWORD_REACH_PX * S);
  const pommel = add(hand, -dir[0] * (HILT_BACK_PX + 2) * S, -dir[1] * (HILT_BACK_PX + 2) * S);
  const rearHand = add(hand, -dir[0] * HILT_BACK_PX * S * 0.8, -dir[1] * HILT_BACK_PX * S * 0.8);
  const rearElbow = joint(rearRoot, rearHand, 34 * S, f);

  const makeLeg = (offsetX: number, offsetY: number, far: boolean): Characters.RigLeg => {
    const lift = clamp(offsetY, -MAX_FOOT_LIFT_PX, 0);
    const legHip: Characters.Point = [hip[0] + (far ? -7 : 7) * f * S, hip[1]];
    const gx = x + offsetX * f * S - legHip[0];
    const gy = baseY + (GROUND_OFFSET_PX - ANKLE_HEIGHT_PX + lift) * S - legHip[1];
    const chord = Math.hypot(gx, gy) || 1;
    const m = Math.min(1, (2 * LEG_BONE_PX * S) / chord);
    const ankle: Characters.Point = [legHip[0] + gx * m, legHip[1] + gy * m];
    const maxBend = (KNEE_BEND_PX + Math.max(0, pose.crouch - 30) * 0.8) * S;
    const boneLength = Math.min(LEG_BONE_PX * S, Math.hypot((chord * m) / 2, maxBend));
    return {
      hip: legHip,
      knee: joint(legHip, ankle, boneLength, -f),
      ankle,
      foot: add(ankle, 0, ANKLE_HEIGHT_PX * S),
    };
  };

  const w = TORSO_HALF_WIDTH_PX * S;
  const hw = 15 * S;
  return {
    hip,
    shoulder,
    head: add(shoulder, 7 * f * S, -22 * S),
    hand,
    elbow,
    armRoots: [rearRoot, frontRoot],
    rearHand,
    rearElbow,
    dir,
    base,
    tip,
    pommel,
    legs: [
      makeLeg(pose.backFootX, pose.backFootY, true),
      makeLeg(pose.frontFootX, pose.frontFootY, false),
    ],
    torso: [
      [shoulder[0] - w, shoulder[1] - 4 * S],
      [shoulder[0] + w, shoulder[1] - 4 * S],
      [hip[0] + hw, hip[1] + 4 * S],
      [hip[0] - hw, hip[1] + 4 * S],
    ],
    groundY,
  };
}
