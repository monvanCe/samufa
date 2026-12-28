import { decayTrails } from "./trail";

const SPARK_GRAVITY = 900;
const GHOST_DECAY = 6;
const STREAK_DECAY = 6;

export function updateEffects(world: Effects.World, dt: number, view: Effects.ViewMetrics): void {
  const drag = 0.97 ** (dt * 60);
  for (const p of world.particles) {
    if (p.life <= 0) continue;
    p.life -= dt;
    p.vy += SPARK_GRAVITY * view.scale * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= drag;
    if (p.y > view.groundY && p.vy > 0) {
      p.y = view.groundY;
      p.vy *= -0.4;
    }
  }
  for (const r of world.rings) {
    if (r.life <= 0) continue;
    r.life -= dt * 4;
    r.r += 600 * dt;
  }
  for (const g of world.glows) {
    if (g.life > 0) g.life -= dt * g.decay;
  }
  for (const s of world.streaks) {
    if (s.life > 0) s.life -= dt * STREAK_DECAY;
  }
  for (const g of world.ghosts) {
    if (g.life > 0) g.life -= dt * GHOST_DECAY;
  }
  decayTrails(world, dt);
  world.shake *= 0.00002 ** dt;
}

/** Sarsıntı ofseti (kadraj katmanı için). */
export function shakeOffset(world: Effects.World, timeMs: number): { x: number; y: number } {
  if (world.shake < 0.5) return { x: 0, y: 0 };
  const s = world.shake * 0.35;
  const t = timeMs * 0.04;
  return { x: Math.sin(t * 1.7) * s, y: Math.cos(t * 2.3) * s };
}
