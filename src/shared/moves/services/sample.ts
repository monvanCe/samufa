import { lerp } from "@app-shared/utils";

const POSE_KEYS: readonly (keyof Moves.Pose)[] = [
  "x",
  "y",
  "crouch",
  "lean",
  "a",
  "hx",
  "hy",
  "f1x",
  "f1y",
  "f2x",
  "f2y",
  "rot",
];

function copyPose(pose: Moves.Pose): Moves.Pose {
  return { ...pose };
}

function lerpPose(a: Moves.Pose, b: Moves.Pose, alpha: number): Moves.Pose {
  const out = {} as Moves.Pose;
  for (const key of POSE_KEYS) {
    out[key] = lerp(a[key], b[key], alpha);
  }
  return out;
}

export function samplePose(move: Moves.Move, t: number): Moves.Pose {
  const { keyframes } = move;
  const first = keyframes[0]!;
  const last = keyframes[keyframes.length - 1]!;

  if (t <= first.t) {
    return copyPose(first.pose);
  }
  if (t >= last.t) {
    return copyPose(last.pose);
  }

  for (let i = 0; i < keyframes.length - 1; i++) {
    const left = keyframes[i]!;
    const right = keyframes[i + 1]!;
    if (t <= right.t) {
      const span = right.t - left.t;
      const alpha = span === 0 ? 0 : (t - left.t) / span;
      return lerpPose(left.pose, right.pose, alpha);
    }
  }

  return copyPose(last.pose);
}

export function eventsBetween(move: Moves.Move, from: number, to: number): Moves.MoveEvent[] {
  if (to <= from) {
    return [];
  }

  const effectiveFrom = from < 0 ? -Infinity : from;

  return move.events
    .filter((event) => effectiveFrom < event.t && event.t <= to)
    .slice()
    .sort((a, b) => a.t - b.t);
}
