import { TRAIL_POINTS } from "../consts/pool";

const TRAIL_LIFE = 0.22;
const TRAIL_PUSH_INTERVAL = 1 / 90;

let trailCooldown = { player: 0, bot: 0 };

export function resetTrailCooldown(): void {
  trailCooldown = { player: 0, bot: 0 };
}

function pushTrail(side: "player" | "bot", world: Effects.World, x: number, y: number): void {
  const trails = world.trails;
  const key = side === "player" ? "playerHead" : "botHead";
  const arr = side === "player" ? trails.player : trails.bot;
  const idx = trails[key];
  arr[idx] = { x, y, life: TRAIL_LIFE };
  trails[key] = (idx + 1) % TRAIL_POINTS;
}

export function maybePushSwordTrail(
  world: Effects.World,
  side: "player" | "bot",
  x: number,
  y: number,
  dt: number,
  attacking: boolean,
): void {
  if (!attacking) return;
  trailCooldown[side] -= dt;
  if (trailCooldown[side] > 0) return;
  trailCooldown[side] = TRAIL_PUSH_INTERVAL;
  pushTrail(side, world, x, y);
}

export function updateEffects(world: Effects.World, dt: number): void {
  for (const p of world.particles) {
    if (p.life <= 0) continue;
    p.life -= dt;
    p.vy += 900 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.97;
    if (p.y > 90 && p.vy > 0) {
      p.y = 90;
      p.vy *= -0.4;
    }
  }
  for (const r of world.rings) {
    if (r.life <= 0) continue;
    r.life -= dt * 4;
    r.r += 600 * dt;
  }
  for (const side of ["player", "bot"] as const) {
    const arr = world.trails[side];
    for (const t of arr) {
      if (t.life > 0) t.life -= dt * 4.5;
    }
  }
  world.flash *= 0.0001 ** dt;
  world.shake *= 0.00002 ** dt;
}

/** Sarsıntı ofseti (kadraj katmanı için). */
export function shakeOffset(world: Effects.World, timeMs: number): { x: number; y: number } {
  if (world.shake < 0.5) return { x: 0, y: 0 };
  const s = world.shake * 0.35;
  const t = timeMs * 0.04;
  return { x: Math.sin(t * 1.7) * s, y: Math.cos(t * 2.3) * s };
}
