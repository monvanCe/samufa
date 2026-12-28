export type Pose = {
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
};

export type Keyframe = {
  t: number;
  pose: Pose;
};

export type MoveEvent = {
  t: number;
  kind: "clash" | "kick" | "dust";
};

export type Move = {
  id: string;
  name: string;
  duration: number;
  keyframes: Keyframe[];
  events: MoveEvent[];
};
