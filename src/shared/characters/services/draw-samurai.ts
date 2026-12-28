import type { Graphics } from "pixi.js";
import { drawCape, drawLeg, drawShoulderArmor, drawTorso } from "./draw-body";
import { fillPoly, lerpPoint, strokePath } from "./draw-primitives";
import { computeRig } from "./rig";
import { poseForPhase } from "./skeleton";

function drawHead(
  g: Graphics,
  rig: Characters.Rig,
  definition: Characters.Definition,
  S: number,
  f: -1 | 1,
): void {
  const pal = definition.palette;
  const hd = rig.head;
  const at = (x: number, y: number): Characters.Point => [hd[0] + x * f * S, hd[1] + y * S];
  g.circle(hd[0], hd[1], 13 * S);
  g.fill(pal.skin);
  if (definition.kind === "bot") {
    fillPoly(g, [at(-11, 1), at(14, 2), at(8, 16), at(-9, 13)], 0x141a2c);
    fillPoly(g, [at(-34, -3), at(-6, -24), at(6, -25), at(36, -2)], pal.headgear);
    for (const x of [-22, -10, 2, 14, 25]) {
      strokePath(g, [at(0, -24), at(x, -3)], S, 0x4f4128);
    }
    strokePath(g, [at(-34, -3), at(36, -2)], 3 * S, 0x352b1b);
  } else {
    fillPoly(g, [at(-15, -2), at(-12, -15), at(0, -21), at(12, -14), at(16, -4)], pal.headgear);
    fillPoly(g, [at(-14, -4), at(-27, 10), at(-12, 13), at(-6, 2)], pal.armorDark);
    fillPoly(g, [at(1, 3), at(15, 1), at(10, 15), at(0, 12)], 0x14141b);
    for (const k of [-1, 1]) {
      strokePath(g, [at(8, -17), at(8 + k * 13, -30), at(8 + k * 16, -45)], 3.5 * S, pal.trim);
    }
  }
  strokePath(g, [at(2, -3), at(12, -4)], 2.5 * S, pal.edge);
}

function drawArms(g: Graphics, rig: Characters.Rig, pal: Characters.Palette, S: number): void {
  const arms = [
    { root: rig.armRoots[0], elbow: rig.rearElbow, hand: rig.rearHand },
    { root: rig.armRoots[1], elbow: rig.elbow, hand: rig.hand },
  ];
  for (const { root, elbow, hand } of arms) {
    fillPoly(
      g,
      [
        [root[0], root[1] - 7 * S],
        [elbow[0] + 4 * S, elbow[1] - 6 * S],
        [elbow[0], elbow[1] + 17 * S],
        [root[0], root[1] + 14 * S],
      ],
      pal.robe,
    );
    strokePath(g, [elbow, hand], 8 * S, pal.skin);
    strokePath(g, [elbow, lerpPoint(elbow, hand, 0.7)], 11 * S, 0x242633);
  }
}

/** Kabza ve iki el; eller kabzanın üstünde durur. */
function drawHilt(g: Graphics, rig: Characters.Rig, pal: Characters.Palette, S: number): void {
  strokePath(g, [rig.pommel, rig.base], 7 * S, 0x15121a);
  for (const [p, r] of [
    [rig.rearHand, 5 * S],
    [rig.hand, 5.5 * S],
  ] as const) {
    g.circle(p[0], p[1], r);
    g.fill(pal.skin);
    g.circle(p[0], p[1], r);
    g.stroke({ width: 1.2 * S, color: 0x6b4a36, alpha: 0.8 });
  }
}

function drawBlade(
  g: Graphics,
  rig: Characters.Rig,
  pal: Characters.Palette,
  S: number,
  f: -1 | 1,
): void {
  const { base, tip, dir } = rig;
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
  strokePath(
    g,
    [
      [base[0] - dir[1] * 9 * S, base[1] + dir[0] * 9 * S],
      [base[0] + dir[1] * 9 * S, base[1] - dir[0] * 9 * S],
    ],
    5 * S,
    pal.trim,
  );
}

/** Her dövüşçü için iki Graphics nesnesini (gövde, kılıç) yeniden çizer; döngüde yeni nesne üretmez. */
export function drawSamurai(input: Characters.DrawInput): void {
  const {
    graphics: g,
    bladeGraphics: bg,
    screenX,
    baseY,
    pixelScale: S,
    facing: f,
    definition,
  } = input;
  const pal = definition.palette;
  const pose = poseForPhase({
    phase: input.fighter.phase,
    phaseTime: input.fighter.phaseTime,
    facing: f,
    moving: input.moving,
    whiffed: input.fighter.whiffed,
    timing: input.timing,
  });
  const rig = computeRig({ x: screenX, baseY, scale: S, facing: f, pose });

  g.clear();
  bg.clear();

  g.ellipse(screenX, rig.groundY + 2 * S, 46 * S, 9 * S);
  g.fill({ color: 0x000000, alpha: 0.4 });

  if (definition.kind === "bot") {
    drawCape(g, rig, pal, S, f, input.moving);
  }
  drawLeg(g, rig.legs[0], pal, S, f, true);
  drawLeg(g, rig.legs[1], pal, S, f, false);
  drawTorso(g, rig, definition, S, f);
  drawHead(g, rig, definition, S, f);
  drawArms(g, rig, pal, S);
  if (definition.kind === "player") {
    drawShoulderArmor(g, rig, pal, S, f);
  }
  drawHilt(g, rig, pal, S);
  drawBlade(bg, rig, pal, S, f);

  const flash = input.hitFlash ?? 0;
  if (flash > 0.02) {
    g.circle(screenX, rig.shoulder[1] - 8 * S, 42 * S);
    g.fill({ color: 0xffffff, alpha: flash * 0.42 });
  }
}
