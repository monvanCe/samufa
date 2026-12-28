const TWO_PI = Math.PI * 2;

/** Kıvılcım sayıları: çarpışma en az 60, isabet en az 35. */
const CLASH_SPARKS = 80;
const HIT_SPARKS = 40;

const BLUR_INTERVAL = 1 / 40;

function allocFree<T extends { life: number }>(pool: T[]): T | null {
  for (const item of pool) {
    if (item.life <= 0) return item;
  }
  return null;
}

/** Temas noktasından hız yönünde uzayan kıvılcımlar; aynı tohum ve konumda deterministiktir. */
export function sparkBurst(
  world: Effects.World,
  x: number,
  y: number,
  kind: Effects.BurstKind,
  scale: number,
): void {
  const rng = world.rng;
  const count = kind === "clash" ? CLASH_SPARKS : HIT_SPARKS;
  const maxSpeed = kind === "clash" ? 850 : 700;
  for (let i = 0; i < count; i++) {
    const slot = allocFree(world.particles);
    if (!slot) break;
    const a = rng() * TWO_PI;
    const speed = (120 + rng() * (maxSpeed - 120)) * scale;
    slot.x = x;
    slot.y = y;
    slot.vx = Math.cos(a) * speed;
    slot.vy = Math.sin(a) * speed - 120 * scale;
    slot.maxLife = 0.2 + rng() * 0.5;
    slot.life = slot.maxLife;
    slot.hue = 40 + (rng() - 0.5) * 24;
  }
}

export function spawnRing(world: Effects.World, x: number, y: number): void {
  const slot = allocFree(world.rings);
  if (!slot) return;
  slot.x = x;
  slot.y = y;
  slot.r = 6;
  slot.life = 1;
}

function spawnGlow(
  world: Effects.World,
  x: number,
  y: number,
  radius: number,
  decay: number,
  tint: number,
): void {
  const slot = allocFree(world.glows);
  if (!slot) return;
  slot.x = x;
  slot.y = y;
  slot.radius = radius;
  slot.decay = decay;
  slot.tint = tint;
  slot.life = 1;
}

/** Temas noktasında kıvılcım, halka, sıkı parlak çekirdek ve sıcak ışık lekesi. */
export function contactBurst(
  world: Effects.World,
  point: Effects.Vec,
  kind: Effects.BurstKind,
  scale: number,
): void {
  const [x, y] = point;
  sparkBurst(world, x, y, kind, scale);
  spawnRing(world, x, y);
  spawnGlow(world, x, y, 34 * scale, 9, 0xfff4c8);
  spawnGlow(world, x, y, (kind === "clash" ? 150 : 115) * scale, 3.4, 0xff9a28);
}

/** Vurulanın silüetinin tonunda gövde parlaması. */
export function victimGlow(
  world: Effects.World,
  point: Effects.Vec,
  tint: number,
  scale: number,
): void {
  spawnGlow(world, point[0], point[1], 95 * scale, 4, tint);
}

export function addShake(world: Effects.World, amount: number): void {
  world.shake = Math.max(world.shake, amount);
}

/** Saldırı atılışında arkada kısa yatay hız çizgileri ve hafif gölge görüntü bırakır. */
export function emitAttackBlur(world: Effects.World, input: Effects.BlurInput, dt: number): void {
  const { side, shoulder, hip, foot, facing, tint, scale } = input;
  world.blurTimer[side] -= dt;
  if (world.blurTimer[side] > 0) return;
  world.blurTimer[side] = BLUR_INTERVAL;

  const ghost = allocFree(world.ghosts);
  if (ghost) {
    ghost.shoulder = shoulder;
    ghost.hip = hip;
    ghost.foot = foot;
    ghost.tint = tint;
    ghost.width = 24 * scale;
    ghost.life = 1;
  }

  const rng = world.rng;
  const top = shoulder[1] - 20 * scale;
  const bottom = foot[1] - 8 * scale;
  for (let i = 0; i < 3; i++) {
    const streak = allocFree(world.streaks);
    if (!streak) break;
    streak.x = hip[0] - facing * (14 + rng() * 40) * scale;
    streak.y = top + rng() * (bottom - top);
    streak.len = (26 + rng() * 44) * scale;
    streak.dir = -facing as -1 | 1;
    streak.life = 1;
  }
}
