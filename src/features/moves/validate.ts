import type { Keyframe, Move, MoveEvent, Pose } from "./schema";

const POSE_KEYS: readonly (keyof Pose)[] = [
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

const EVENT_KINDS: ReadonlySet<MoveEvent["kind"]> = new Set(["clash", "kick", "dust"]);

export class MoveValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MoveValidationError";
  }
}

function fail(path: string, reason: string): never {
  throw new MoveValidationError(`${path}: ${reason}`);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requireFiniteNumber(value: unknown, path: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    fail(path, "expected finite number");
  }
  return value;
}

function requireNonEmptyString(value: unknown, path: string): string {
  if (typeof value !== "string" || value.length === 0) {
    fail(path, "expected non-empty string");
  }
  return value;
}

function validatePose(value: unknown, path: string): Pose {
  if (!isPlainObject(value)) {
    fail(path, "expected object");
  }
  const pose = {} as Pose;
  for (const key of POSE_KEYS) {
    pose[key] = requireFiniteNumber(value[key], `${path}.${key}`);
  }
  return pose;
}

function validateKeyframe(value: unknown, path: string): Keyframe {
  if (!isPlainObject(value)) {
    fail(path, "expected object");
  }
  const t = requireFiniteNumber(value.t, `${path}.t`);
  if (t < 0 || t > 1) {
    fail(`${path}.t`, "expected number in [0, 1]");
  }
  const pose = validatePose(value.pose, `${path}.pose`);
  return { t, pose };
}

function validateEvent(value: unknown, path: string): MoveEvent {
  if (!isPlainObject(value)) {
    fail(path, "expected object");
  }
  const t = requireFiniteNumber(value.t, `${path}.t`);
  if (t < 0 || t > 1) {
    fail(`${path}.t`, "expected number in [0, 1]");
  }
  const kind = value.kind;
  if (typeof kind !== "string" || !EVENT_KINDS.has(kind as MoveEvent["kind"])) {
    fail(`${path}.kind`, 'expected "clash", "kick", or "dust"');
  }
  return { t, kind: kind as MoveEvent["kind"] };
}

export function validateMove(input: unknown): Move {
  if (!isPlainObject(input)) {
    fail("move", "expected object");
  }

  const id = requireNonEmptyString(input.id, "id");
  const name = requireNonEmptyString(input.name, "name");
  const duration = requireFiniteNumber(input.duration, "duration");
  if (duration <= 0) {
    fail("duration", "expected number > 0");
  }

  if (!Array.isArray(input.keyframes)) {
    fail("keyframes", "expected array");
  }
  if (input.keyframes.length < 2) {
    fail("keyframes", "expected at least 2 elements");
  }

  const keyframes: Keyframe[] = [];
  for (let i = 0; i < input.keyframes.length; i++) {
    keyframes.push(validateKeyframe(input.keyframes[i], `keyframes[${i}]`));
  }

  if (keyframes[0]!.t !== 0) {
    fail("keyframes[0].t", "expected 0");
  }
  const lastIndex = keyframes.length - 1;
  if (keyframes[lastIndex]!.t !== 1) {
    fail(`keyframes[${lastIndex}].t`, "expected 1");
  }

  for (let i = 1; i < keyframes.length; i++) {
    if (keyframes[i]!.t <= keyframes[i - 1]!.t) {
      fail(`keyframes[${i}].t`, "expected strictly increasing t values");
    }
  }

  if (!Array.isArray(input.events)) {
    fail("events", "expected array");
  }
  const events: MoveEvent[] = [];
  for (let i = 0; i < input.events.length; i++) {
    events.push(validateEvent(input.events[i], `events[${i}]`));
  }

  return { id, name, duration, keyframes, events };
}
