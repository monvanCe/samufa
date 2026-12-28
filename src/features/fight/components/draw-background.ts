import type { Graphics } from "pixi.js";
import { lerpColor } from "../utils/color";

const SKY_TOP = 0x05060d;
const SKY_HORIZON = 0x141a30;
const SKY_STRIPS = 48;
const GROUND = 0x0c0d17;

/** Gece düellosu arka planı: yumuşak gökyüzü, kraterli ay, bambu, çimenli zemin. */
export function drawFightBackground(
  g: Graphics,
  width: number,
  height: number,
  horizon: number,
): void {
  g.clear();
  const unit = Math.min(width, height) / 440;

  const stripH = horizon / SKY_STRIPS;
  for (let i = 0; i < SKY_STRIPS; i++) {
    g.rect(0, i * stripH, width, stripH + 1);
    g.fill(lerpColor(SKY_TOP, SKY_HORIZON, i / (SKY_STRIPS - 1)));
  }

  drawMoon(g, width * 0.78, horizon * 0.3, Math.max(24, Math.min(width, horizon) * 0.07));
  drawBamboo(g, width, horizon, unit);
  drawGround(g, width, height, horizon, unit);
}

function drawMoon(g: Graphics, x: number, y: number, r: number): void {
  g.circle(x, y, r * 1.9);
  g.fill({ color: 0x8f9bc0, alpha: 0.07 });
  g.circle(x, y, r);
  g.fill({ color: 0x8f9bc0, alpha: 0.55 });
  for (const [dx, dy, cr] of [
    [-0.32, -0.3, 0.22],
    [0.3, 0.18, 0.15],
    [0.12, -0.5, 0.09],
    [-0.15, 0.4, 0.11],
  ] as const) {
    g.circle(x + dx * r, y + dy * r, cr * r);
    g.fill({ color: 0x282e46, alpha: 0.5 });
  }
}

function drawBamboo(g: Graphics, width: number, horizon: number, unit: number): void {
  const count = 22;
  for (let i = 0; i < count; i++) {
    const x = (((i * 97 + 31) % 1000) / 1000) * width;
    const lean = (i % 3) * 14 * unit * 0.3;
    g.moveTo(x, horizon);
    g.lineTo(x + lean, -10);
    g.stroke({ width: (5 + ((i * i) % 7)) * unit * 0.6, color: 0x080b16, alpha: 0.85 });
  }
  const nodeY = horizon * 0.18;
  for (let i = 0; i < count; i++) {
    const x = (((i * 97 + 31) % 1000) / 1000) * width;
    const w = (5 + ((i * i) % 7)) * unit * 0.6;
    for (let k = 1; k < 5; k++) {
      const y = horizon - k * nodeY - (i % 4) * 9 * unit;
      const lean = (i % 3) * 14 * unit * 0.3 * ((horizon - y) / (horizon + 10));
      g.moveTo(x + lean - w * 0.7, y);
      g.lineTo(x + lean + w * 0.7, y);
    }
  }
  g.stroke({ width: Math.max(1, unit), color: 0x14352b, alpha: 0.7 });
}

function drawGround(
  g: Graphics,
  width: number,
  height: number,
  horizon: number,
  unit: number,
): void {
  g.rect(0, horizon, width, height - horizon);
  g.fill(GROUND);
  g.moveTo(0, horizon);
  g.lineTo(width, horizon);
  g.stroke({ width: 2, color: 0x1a1f2e, alpha: 0.9 });

  const step = 14 * unit;
  const blades = Math.ceil(width / step) + 1;
  for (const [color, offset] of [
    [0x1d3a2c, 0],
    [0x2a4d38, 1],
  ] as const) {
    for (let i = 0; i < blades; i++) {
      const x = i * step + ((i * 53) % 17) * unit + offset * 6 * unit;
      const h = (6 + ((i * i + offset * 5) % 11)) * unit;
      g.moveTo(x, horizon + 3 * unit);
      g.lineTo(x + ((i % 5) - 2) * 2 * unit, horizon - h * 0.6);
    }
    g.stroke({ width: Math.max(1, 1.5 * unit), color, alpha: 0.95 });
  }

  for (let i = 0; i < 8; i++) {
    const y = horizon + (i + 1) * ((height - horizon) / 9);
    g.moveTo(0, y);
    g.lineTo(width, y);
  }
  g.stroke({ width: 1, color: 0x8ca0dc, alpha: 0.06 });
}
