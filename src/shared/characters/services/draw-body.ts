import type { Graphics } from "pixi.js";
import { fillPoly, lerpPoint, limb, strokePath } from "./draw-primitives";

const WRAP_BAND_STARTS = [0.6, 0.75, 0.9] as const;

/** Sargılı bacak, tabi ve sandalet; taban yere basar. */
export function drawLeg(
  g: Graphics,
  leg: Characters.RigLeg,
  pal: Characters.Palette,
  S: number,
  f: -1 | 1,
  far: boolean,
): void {
  const { hip, knee, ankle, foot } = leg;
  const shade = far ? 0.3 : 0;
  limb(g, hip, knee, 15 * S, 12 * S, pal.hakama);
  g.circle(knee[0], knee[1], 12 * S);
  g.fill(pal.hakama);
  limb(g, knee, ankle, 13 * S, 7 * S, pal.hakama);
  limb(g, lerpPoint(knee, ankle, 0.45), ankle, 9 * S, 6 * S, 0x2b2e3d);
  for (const t of WRAP_BAND_STARTS) {
    limb(g, lerpPoint(knee, ankle, t), lerpPoint(knee, ankle, t + 0.04), 9 * S, 8 * S, pal.wrap);
  }
  strokePath(g, [hip, knee], 1.5 * S, 0xffffff, 0.14);

  const sole = foot[1] - 1.5 * S;
  strokePath(
    g,
    [
      [foot[0] - 5 * f * S, foot[1] - 5 * S],
      [foot[0] + 15 * f * S, foot[1] - 5 * S],
    ],
    7 * S,
    0xd8d2c4,
  );
  strokePath(
    g,
    [
      [foot[0] - 7 * f * S, sole],
      [foot[0] + 17 * f * S, sole],
    ],
    3 * S,
    0x8a6a3a,
  );
  strokePath(
    g,
    [
      [foot[0] + 11 * f * S, sole - 2 * S],
      [foot[0] + 14 * f * S, foot[1] - 8 * S],
    ],
    1.4 * S,
    0x8a6a3a,
  );
  if (far) {
    limb(g, hip, knee, 15 * S, 12 * S, 0x000000, shade);
    limb(g, knee, ankle, 13 * S, 7 * S, 0x000000, shade);
  }
}

/** Bot pelerini: gövdenin arkasında dalgalanır. */
export function drawCape(
  g: Graphics,
  rig: Characters.Rig,
  pal: Characters.Palette,
  S: number,
  f: -1 | 1,
  moving: boolean,
): void {
  const trail = moving ? -42 : -20;
  for (const [offset, color] of [
    [0, 0x10162b],
    [9, pal.cape],
  ] as const) {
    fillPoly(
      g,
      [
        [rig.shoulder[0] - 18 * f * S, rig.shoulder[1]],
        [rig.shoulder[0] + 4 * f * S, rig.shoulder[1] + 4 * S],
        [rig.hip[0] + (offset - 8) * f * S, rig.hip[1] + 8 * S],
        [rig.hip[0] + (trail + offset - 6) * f * S, rig.hip[1] + 70 * S],
        [rig.hip[0] + (trail + offset - 44) * f * S, rig.hip[1] + 58 * S],
      ],
      color,
    );
  }
}

function drawWavePattern(
  g: Graphics,
  rig: Characters.Rig,
  pal: Characters.Palette,
  S: number,
): void {
  for (let row = 0; row < 3; row++) {
    const mid = lerpPoint(rig.shoulder, rig.hip, 0.28 + row * 0.24);
    for (let col = -1; col <= 1; col++) {
      const cx = mid[0] + (col * 12 + (row % 2) * 6) * S;
      for (const r of [3, 6, 9]) {
        g.moveTo(cx - r * S, mid[1]);
        g.arc(cx, mid[1], r * S, Math.PI, Math.PI * 2);
        g.stroke({ width: S, color: pal.pattern, alpha: 0.8 });
      }
    }
  }
}

/** Gövde: kimono, yaka, kuşak ve kın; oyuncuda plakalı göğüs ile etek zırhı. */
export function drawTorso(
  g: Graphics,
  rig: Characters.Rig,
  definition: Characters.Definition,
  S: number,
  f: -1 | 1,
): void {
  const pal = definition.palette;
  const { shoulder: sh, hip } = rig;
  fillPoly(g, rig.torso, pal.robe);
  fillPoly(
    g,
    [
      [sh[0] - 21 * f * S, sh[1] - 4 * S],
      [sh[0] - 5 * f * S, sh[1] - 4 * S],
      [hip[0] - 3 * f * S, hip[1] + 4 * S],
      [hip[0] - 15 * f * S, hip[1] + 4 * S],
    ],
    0x000000,
    0.35,
  );
  strokePath(
    g,
    [
      [sh[0] + 21 * f * S, sh[1] - 4 * S],
      [hip[0] + 15 * f * S, hip[1] + 4 * S],
    ],
    2 * S,
    pal.edge,
  );
  if (definition.kind === "bot") {
    drawWavePattern(g, rig, pal, S);
  }
  strokePath(
    g,
    [
      [sh[0] - 9 * f * S, sh[1] - 3 * S],
      [(sh[0] + hip[0]) / 2 + 8 * f * S, (sh[1] + hip[1]) / 2],
      [sh[0] + 12 * f * S, sh[1] - 2 * S],
    ],
    4 * S,
    0xe9e4d6,
  );
  strokePath(
    g,
    [
      [hip[0] - 15 * S, hip[1]],
      [hip[0] + 15 * S, hip[1]],
    ],
    11 * S,
    pal.sash,
  );
  strokePath(g, [hip, [hip[0] - 60 * f * S, hip[1] + 22 * S]], 6 * S, 0x0c0c12);
  strokePath(
    g,
    [
      [hip[0] - 54 * f * S, hip[1] + 19.5 * S],
      [hip[0] - 60 * f * S, hip[1] + 22 * S],
    ],
    7 * S,
    pal.trim,
  );

  if (definition.kind === "player") {
    for (let i = 0; i < 4; i++) {
      const y = sh[1] + 12 * S + i * 10 * S;
      strokePath(
        g,
        [
          [sh[0] - 15 * S, y],
          [sh[0] + 17 * S, y],
        ],
        7 * S,
        pal.armor,
      );
      strokePath(
        g,
        [
          [sh[0] - 15 * S, y - 3 * S],
          [sh[0] + 17 * S, y - 3 * S],
        ],
        1.5 * S,
        pal.trim,
      );
    }
    for (const x of [-18, -2, 14]) {
      for (let i = 0; i < 3; i++) {
        const y = hip[1] + 8 * S + i * 9 * S;
        strokePath(
          g,
          [
            [hip[0] + (x - 6) * S, y],
            [hip[0] + (x + 8) * S, y],
          ],
          7 * S,
          pal.armorDark,
        );
        strokePath(
          g,
          [
            [hip[0] + (x - 6) * S, y + 3 * S],
            [hip[0] + (x + 8) * S, y + 3 * S],
          ],
          S,
          pal.trim,
        );
      }
    }
  }
}

/** Oyuncunun katmanlı omuz zırhı. */
export function drawShoulderArmor(
  g: Graphics,
  rig: Characters.Rig,
  pal: Characters.Palette,
  S: number,
  f: -1 | 1,
): void {
  for (let i = 0; i < 4; i++) {
    const x = rig.shoulder[0] - 12 * f * S - i * 3 * f * S;
    const y = rig.shoulder[1] - 4 * S + i * 7 * S;
    strokePath(
      g,
      [
        [x - 11 * S, y],
        [x + 11 * S, y + 2 * S],
      ],
      6 * S,
      pal.armor,
    );
    strokePath(
      g,
      [
        [x - 11 * S, y - 2 * S],
        [x + 11 * S, y],
      ],
      1.5 * S,
      i % 2 ? pal.sash : 0x8a8fa8,
    );
  }
}
