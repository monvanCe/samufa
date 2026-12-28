declare namespace Moves {
  interface Pose {
    x: number;
    y: number;
    crouch: number;
    lean: number;
    a: number;
    hx: number;
    hy: number;
    f1x: number;
    f1y: number;
    f2x: number;
    f2y: number;
    rot: number;
  }

  interface Keyframe {
    t: number;
    pose: Pose;
  }

  type EventKind = "clash" | "kick" | "dust";

  interface MoveEvent {
    t: number;
    kind: EventKind;
  }

  interface Move {
    id: string;
    name: string;
    duration: number;
    keyframes: Keyframe[];
    events: MoveEvent[];
  }
}
