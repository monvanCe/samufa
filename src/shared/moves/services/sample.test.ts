import { describe, expect, it } from "vitest";
import { eventsBetween, samplePose } from "./sample";

const poseAt = (x: number, rot = 0): Moves.Pose => ({
  x,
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
  rot,
});

function makeMove(overrides?: Partial<Moves.Move>): Moves.Move {
  return {
    id: "test",
    name: "Test",
    duration: 1,
    keyframes: [
      { t: 0, pose: poseAt(0, 0) },
      { t: 0.5, pose: poseAt(10, Math.PI) },
      { t: 1, pose: poseAt(20, Math.PI * 2) },
    ],
    events: [
      { t: 0, kind: "dust" },
      { t: 0.25, kind: "kick" },
      { t: 0.5, kind: "clash" },
      { t: 0.75, kind: "kick" },
      { t: 1, kind: "dust" },
    ],
    ...overrides,
  };
}

describe("samplePose", () => {
  it("interpolates between keyframes at the midpoint", () => {
    const move = makeMove();
    const pose = samplePose(move, 0.25);
    expect(pose.x).toBe(5);
    expect(pose.rot).toBe(Math.PI / 2);
  });

  it("returns a copy and does not mutate the move", () => {
    const move = makeMove();
    const before = JSON.stringify(move);
    const pose = samplePose(move, 0.25);
    pose.x = 999;
    expect(JSON.stringify(move)).toBe(before);
  });

  it("clamps below range to the first keyframe", () => {
    const move = makeMove();
    const pose = samplePose(move, -0.5);
    expect(pose.x).toBe(0);
    expect(pose.rot).toBe(0);
  });

  it("clamps above range to the last keyframe", () => {
    const move = makeMove();
    const pose = samplePose(move, 2);
    expect(pose.x).toBe(20);
    expect(pose.rot).toBe(Math.PI * 2);
  });

  it("returns an exact keyframe pose when t matches", () => {
    const move = makeMove();
    const pose = samplePose(move, 0.5);
    expect(pose.x).toBe(10);
    expect(pose.rot).toBe(Math.PI);
  });

  it("lerps angles without shortest-path correction", () => {
    const move = makeMove({
      keyframes: [
        { t: 0, pose: poseAt(0, 350) },
        { t: 1, pose: poseAt(0, 10) },
      ],
    });
    const pose = samplePose(move, 0.5);
    expect(pose.rot).toBe(180);
  });
});

describe("eventsBetween", () => {
  it("returns events with from < t <= to in time order", () => {
    const move = makeMove();
    expect(eventsBetween(move, 0.2, 0.6)).toEqual([
      { t: 0.25, kind: "kick" },
      { t: 0.5, kind: "clash" },
    ]);
  });

  it("excludes t=0 when from is 0", () => {
    const move = makeMove();
    expect(eventsBetween(move, 0, 0.5).some((e) => e.t === 0)).toBe(false);
  });

  it("includes t=0 when from is negative", () => {
    const move = makeMove();
    expect(eventsBetween(move, -0.1, 0.5)).toEqual([
      { t: 0, kind: "dust" },
      { t: 0.25, kind: "kick" },
      { t: 0.5, kind: "clash" },
    ]);
  });

  it("returns empty when to <= from", () => {
    const move = makeMove();
    expect(eventsBetween(move, 0.5, 0.5)).toEqual([]);
    expect(eventsBetween(move, 0.6, 0.2)).toEqual([]);
  });

  it("does not mutate the move events array order", () => {
    const move = makeMove();
    const eventsRef = move.events;
    eventsBetween(move, -1, 1);
    expect(move.events).toBe(eventsRef);
  });
});
