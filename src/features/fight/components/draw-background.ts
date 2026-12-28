import type { Graphics } from "pixi.js";

/** Gece düellosu arka planı: gökyüzü, ay, bambu, zemin. */
export function drawFightBackground(g: Graphics, width: number, height: number): void {
  g.clear();
  g.rect(0, 0, width, height);
  g.fill(0x07080f);

  const horizon = height * 0.62;
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const c = Math.round(lerpChannel(0x05, 0x12, t) * 0x10101 + lerpChannel(0x08, 0x1a, t) * 0x100);
    g.rect(0, height * (0.12 + t * 0.5), width, height * 0.06);
    g.fill(c);
  }

  const moonX = width * 0.78;
  const moonY = height * 0.14;
  const moonR = Math.min(width, height) * 0.055;
  g.circle(moonX, moonY, moonR);
  g.fill({ color: 0xf2f2f2, alpha: 0.92 });
  g.circle(moonX + moonR * 0.25, moonY - moonR * 0.2, moonR * 0.85);
  g.fill({ color: 0x07080f, alpha: 0.35 });

  for (let i = 0; i < 22; i++) {
    const x = (((i * 97) % 1000) / 1000) * width;
    const h = height * (0.28 + ((i * 53) % 40) / 100);
    g.moveTo(x, horizon);
    g.lineTo(x + width * 0.012, horizon - h);
    g.stroke({ width: 1.6 + (i % 3), color: 0x14352b, alpha: 0.55 });
  }

  g.rect(0, horizon, width, height - horizon);
  g.fill(0x0c0d17);
  g.moveTo(0, horizon);
  g.lineTo(width, horizon);
  g.stroke({ width: 2, color: 0x1a1f2e, alpha: 0.9 });

  for (let i = 0; i < 8; i++) {
    const x = width * (0.08 + i * 0.12);
    g.moveTo(x, horizon + 6);
    g.lineTo(x + 40, horizon + 14);
    g.stroke({ width: 1, color: 0x000000, alpha: 0.25 });
  }
}

function lerpChannel(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
