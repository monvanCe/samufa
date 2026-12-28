import type { Graphics } from "pixi.js";

function strokeTrail(g: Graphics, points: Effects.TrailPoint[], scale: number): void {
  const live = points.filter((p) => p.life > 0);
  const first = live[0];
  if (!first || live.length < 2) return;
  g.moveTo(first.x, first.y);
  for (let i = 1; i < live.length; i++) {
    const p = live[i];
    if (!p) continue;
    g.lineTo(p.x, p.y);
  }
  g.stroke({ width: 3 * scale, color: 0xa8c8ff, alpha: 0.55, cap: "round", join: "round" });
}

/** Parçacık, halka ve kılıç izlerini çizer; havuzdaki Graphics'i yeniden kullanır. */
export function drawEffects(input: Effects.DrawInput): void {
  const { graphics: g, world, pixelScale: S } = input;
  g.clear();

  for (const r of world.rings) {
    if (r.life <= 0) continue;
    g.circle(r.x, r.y, r.r * S);
    g.stroke({ width: 2.5 * S, color: 0xfff2a8, alpha: r.life * 0.7 });
  }

  for (const p of world.particles) {
    if (p.life <= 0) continue;
    const alpha = Math.min(1, p.life * 2);
    g.circle(p.x, p.y, (2.2 + p.life * 2) * S);
    g.fill({ color: 0xffe080, alpha });
  }

  strokeTrail(g, world.trails.player, S);
  strokeTrail(g, world.trails.bot, S);

  if (world.flash > 0.02) {
    g.rect(-4000, -4000, 8000, 8000);
    g.fill({ color: 0xfff4a8, alpha: world.flash * 0.35 });
  }
}
