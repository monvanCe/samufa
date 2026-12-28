import type { Graphics } from "pixi.js";
import { joint, lockedSwordAngle, poseForPhase } from "./skeleton";

const SWORD_REACH_PX = 108;

export interface DrawSamuraiInput {
  graphics: Graphics;
  screenX: number;
  baseY: number;
  pixelScale: number;
  facing: -1 | 1;
  fighter: Fight.Fighter;
  moving: boolean;
  timing: Characters.SkeletonTiming;
  definition: Characters.Definition;
}

function strokeLine(
  g: Graphics,
  from: Characters.Point,
  to: Characters.Point,
  width: number,
  color: number,
): void {
  g.moveTo(from[0], from[1]);
  g.lineTo(to[0], to[1]);
  g.stroke({ width, color, cap: "round", join: "round" });
}

/** Tek Graphics nesnesine samurayı yeniden çizer (döngüde yeni nesne üretmez). */
export function drawSamurai(input: DrawSamuraiInput): void {
  const {
    graphics: g,
    screenX,
    baseY,
    pixelScale,
    facing,
    fighter,
    moving,
    timing,
    definition,
  } = input;
  const S = pixelScale;
  const f = facing;
  const pose = poseForPhase({
    phase: fighter.phase,
    phaseTime: fighter.phaseTime,
    facing: f,
    moving,
    timing,
  });
  const pal = definition.palette;
  const x = screenX;
  const y = baseY;

  g.clear();

  const hip: Characters.Point = [x, y + (pose.crouch - 20) * S];
  const shoulder: Characters.Point = [
    hip[0] + Math.sin(pose.lean) * 62 * f * S,
    hip[1] - Math.cos(pose.lean) * 62 * S,
  ];

  const rx = pose.handX * f * S;
  const ry = (pose.handY + 8) * S;
  const rl = Math.hypot(rx, ry) || 1;
  const q = Math.max(34 * S, Math.min(69 * S, rl)) / rl;
  const hand: Characters.Point = [shoulder[0] + rx * q, shoulder[1] + 4 * S + ry * q];
  const elbow = joint([shoulder[0], shoulder[1] + 4 * S], hand, 36 * S, f);

  const fore = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
  const ang = lockedSwordAngle(fore, pose.swordAngle, f);
  const dir: Characters.Point = [Math.cos(ang), Math.sin(ang)];
  const base: Characters.Point = [hand[0] + dir[0] * 10 * S, hand[1] + dir[1] * 10 * S];
  const tip: Characters.Point = [
    hand[0] + dir[0] * SWORD_REACH_PX * S,
    hand[1] + dir[1] * SWORD_REACH_PX * S,
  ];

  g.ellipse(x, y + 92 * S, 38 * S, 10 * S);
  g.fill({ color: 0x000000, alpha: 0.35 });

  const drawLeg = (footOffsetX: number, footOffsetY: number, far: boolean): void => {
    const h: Characters.Point = [hip[0] + (far ? -7 : 7) * f * S, hip[1]];
    const gx = x + footOffsetX * f * S - h[0];
    const gy = y + 90 * S + footOffsetY * S - h[1];
    const m = Math.min(1, (118 * S) / (Math.hypot(gx, gy) || 1));
    const foot: Characters.Point = [h[0] + gx * m, h[1] + gy * m];
    const kn = joint(h, foot, 60 * S, -f);
    strokeLine(g, h, kn, 12 * S, pal.hakama);
    strokeLine(g, kn, foot, 10 * S, pal.hakama);
    g.circle(kn[0], kn[1], 12 * S);
    g.fill(pal.hakama);
  };

  drawLeg(pose.backFootX, pose.backFootY, true);
  drawLeg(pose.frontFootX, pose.frontFootY, false);

  g.poly([
    shoulder[0] - 21 * S,
    shoulder[1] - 4 * S,
    shoulder[0] + 21 * S,
    shoulder[1] - 4 * S,
    hip[0] + 15 * S,
    hip[1] + 4 * S,
    hip[0] - 15 * S,
    hip[1] + 4 * S,
  ]);
  g.fill(pal.robe);

  g.rect(hip[0] - 15 * S, hip[1] - 2 * S, 30 * S, 8 * S);
  g.fill(pal.sash);

  const head: Characters.Point = [shoulder[0] + 7 * f * S, shoulder[1] - 22 * S];
  g.circle(head[0], head[1], 13 * S);
  g.fill(pal.skin);

  if (definition.kind === "bot") {
    g.poly([
      head[0] - 34 * f * S,
      head[1] - 3 * S,
      head[0] - 6 * f * S,
      head[1] - 24 * S,
      head[0] + 36 * f * S,
      head[1] - 2 * S,
    ]);
    g.fill(0x8d7748);
  } else {
    g.poly([
      head[0] - 15 * f * S,
      head[1] - 2 * S,
      head[0] - 12 * f * S,
      head[1] - 15 * S,
      head[0] + 16 * f * S,
      head[1] - 4 * S,
    ]);
    g.fill(0x23141a);
    for (const side of [-1, 1] as const) {
      strokeLine(
        g,
        [head[0] + 8 * f * S, head[1] - 17 * S],
        [head[0] + (8 + side * 16) * f * S, head[1] - 45 * S],
        3.5 * S,
        0xc9a04a,
      );
    }
  }

  strokeLine(g, shoulder, elbow, 8 * S, pal.skin);
  strokeLine(g, elbow, hand, 8 * S, pal.skin);

  const nx = -dir[1] * f;
  const ny = dir[0] * f;
  const mid: Characters.Point = [
    (base[0] + tip[0]) / 2 + nx * 7 * S,
    (base[1] + tip[1]) / 2 + ny * 7 * S,
  ];
  g.moveTo(base[0], base[1]);
  g.quadraticCurveTo(mid[0], mid[1], tip[0], tip[1]);
  g.stroke({ width: 4.5 * S, color: 0x6f7785, cap: "round" });
  g.moveTo(base[0] + nx * 1.2 * S, base[1] + ny * 1.2 * S);
  g.quadraticCurveTo(mid[0] + nx * 1.2 * S, mid[1] + ny * 1.2 * S, tip[0], tip[1]);
  g.stroke({ width: 1.2 * S, color: 0xdfe4ea, cap: "round" });
  strokeLine(g, hand, base, 7 * S, 0x15121a);
}
