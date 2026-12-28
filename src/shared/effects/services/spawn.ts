const TWO_PI = Math.PI * 2;

function allocParticle(world: Effects.World): Effects.Particle | null {
  for (const p of world.particles) {
    if (p.life <= 0) return p;
  }
  return null;
}

function allocRing(world: Effects.World): Effects.Ring | null {
  for (const r of world.rings) {
    if (r.life <= 0) return r;
  }
  return null;
}

/** Kıvılcım patlaması; aynı tohum ve konumda parçacıklar deterministiktir. */
export function sparkBurst(
  world: Effects.World,
  x: number,
  y: number,
  kind: Effects.BurstKind,
): void {
  const rng = world.rng;
  const count = kind === "clash" ? 48 : 18;
  const baseHue = kind === "clash" ? 45 : 38;
  const baseSat = kind === "clash" ? 100 : 90;
  for (let i = 0; i < count; i++) {
    const slot = allocParticle(world);
    if (!slot) break;
    const a = rng() * TWO_PI;
    const speed = 120 + rng() * (kind === "clash" ? 730 : 520);
    slot.x = x;
    slot.y = y;
    slot.vx = Math.cos(a) * speed;
    slot.vy = Math.sin(a) * speed - 120;
    slot.life = 0.2 + rng() * 0.5;
    slot.hue = baseHue + (rng() - 0.5) * 24;
    slot.sat = baseSat + (rng() - 0.5) * 20;
  }
}

export function spawnRing(world: Effects.World, x: number, y: number): void {
  const slot = allocRing(world);
  if (!slot) return;
  slot.x = x;
  slot.y = y;
  slot.r = 6;
  slot.life = 1;
}

export function addFlash(world: Effects.World, amount: number): void {
  world.flash = Math.min(1, world.flash + amount);
}

export function addShake(world: Effects.World, amount: number): void {
  world.shake = Math.max(world.shake, amount);
}
