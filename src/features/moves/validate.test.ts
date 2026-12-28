import { describe, expect, it } from "vitest";
import type { Pose } from "./schema";
import { MoveValidationError, validateMove } from "./validate";

const validPose: Pose = {
  x: 0,
  y: 0,
  crouch: 0,
  lean: 0,
  a: 0,
  hx: 0,
  hy: 0,
  f1x: 0,
  f1y: 0,
  f2x: 0,
  f2y: 0,
  rot: 0,
};

function validMoveInput(overrides?: Record<string, unknown>) {
  return {
    id: "punch",
    name: "Punch",
    duration: 0.5,
    keyframes: [
      { t: 0, pose: validPose },
      { t: 1, pose: { ...validPose, x: 10 } },
    ],
    events: [{ t: 0.5, kind: "kick" }],
    ...overrides,
  };
}

describe("validateMove", () => {
  it("accepts a valid move", () => {
    const move = validateMove(validMoveInput());
    expect(move.id).toBe("punch");
    expect(move.keyframes).toHaveLength(2);
    expect(move.events).toHaveLength(1);
  });

  it("accepts empty events", () => {
    const move = validateMove(validMoveInput({ events: [] }));
    expect(move.events).toEqual([]);
  });

  it("rejects missing top-level field", () => {
    const rest = validMoveInput();
    delete (rest as { id?: string }).id;
    expect(() => validateMove(rest)).toThrow(MoveValidationError);
    try {
      validateMove(rest);
    } catch (e) {
      expect((e as MoveValidationError).message).toContain("id");
    }
  });

  it("rejects unsorted keyframe t values", () => {
    expect(() =>
      validateMove(
        validMoveInput({
          keyframes: [
            { t: 0, pose: validPose },
            { t: 0.6, pose: validPose },
            { t: 0.5, pose: validPose },
            { t: 1, pose: validPose },
          ],
        }),
      ),
    ).toThrow(MoveValidationError);
    try {
      validateMove(
        validMoveInput({
          keyframes: [
            { t: 0, pose: validPose },
            { t: 0.6, pose: validPose },
            { t: 0.5, pose: validPose },
            { t: 1, pose: validPose },
          ],
        }),
      );
    } catch (e) {
      expect((e as MoveValidationError).message).toContain("keyframes[2].t");
    }
  });

  it("rejects keyframe t outside [0, 1]", () => {
    expect(() =>
      validateMove(
        validMoveInput({
          keyframes: [
            { t: 0, pose: validPose },
            { t: 1.2, pose: validPose },
          ],
        }),
      ),
    ).toThrow(MoveValidationError);
    try {
      validateMove(
        validMoveInput({
          keyframes: [
            { t: 0, pose: validPose },
            { t: 1.2, pose: validPose },
          ],
        }),
      );
    } catch (e) {
      expect((e as MoveValidationError).message).toContain("keyframes[1].t");
    }
  });

  it("rejects NaN in pose", () => {
    expect(() =>
      validateMove(
        validMoveInput({
          keyframes: [
            { t: 0, pose: validPose },
            {
              t: 1,
              pose: { ...validPose, lean: Number.NaN },
            },
          ],
        }),
      ),
    ).toThrow(MoveValidationError);
    try {
      validateMove(
        validMoveInput({
          keyframes: [
            { t: 0, pose: validPose },
            {
              t: 1,
              pose: { ...validPose, lean: Number.NaN },
            },
          ],
        }),
      );
    } catch (e) {
      expect((e as MoveValidationError).message).toContain("keyframes[1].pose.lean");
    }
  });

  it("rejects invalid event kind", () => {
    expect(() =>
      validateMove(
        validMoveInput({
          events: [{ t: 0.5, kind: "spark" }],
        }),
      ),
    ).toThrow(MoveValidationError);
    try {
      validateMove(
        validMoveInput({
          events: [{ t: 0.5, kind: "spark" }],
        }),
      );
    } catch (e) {
      expect((e as MoveValidationError).message).toContain("events[0].kind");
    }
  });
});
