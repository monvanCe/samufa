import type { Graphics } from "pixi.js";

export function lerpPoint(a: Characters.Point, b: Characters.Point, t: number): Characters.Point {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

export function fillPoly(
  g: Graphics,
  points: readonly Characters.Point[],
  color: number,
  alpha = 1,
): void {
  g.poly(points.flatMap((p) => [p[0], p[1]]));
  g.fill({ color, alpha });
}

export function strokePath(
  g: Graphics,
  points: readonly Characters.Point[],
  width: number,
  color: number,
  alpha = 1,
): void {
  const [first, ...rest] = points;
  if (!first) {
    return;
  }
  g.moveTo(first[0], first[1]);
  for (const p of rest) {
    g.lineTo(p[0], p[1]);
  }
  g.stroke({ width, color, alpha, cap: "round", join: "round" });
}

/** Uçlarda farklı yarı genişlikli kemik (bacak, kol). */
export function limb(
  g: Graphics,
  a: Characters.Point,
  b: Characters.Point,
  halfA: number,
  halfB: number,
  color: number,
  alpha = 1,
): void {
  const q = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
  const cx = Math.cos(q);
  const cy = Math.sin(q);
  fillPoly(
    g,
    [
      [a[0] + cx * halfA, a[1] + cy * halfA],
      [b[0] + cx * halfB, b[1] + cy * halfB],
      [b[0] - cx * halfB, b[1] - cy * halfB],
      [a[0] - cx * halfA, a[1] - cy * halfA],
    ],
    color,
    alpha,
  );
}
