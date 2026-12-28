import { createRng } from "@app-shared/utils";
import { MAX_GHOSTS, MAX_GLOWS, MAX_PARTICLES, MAX_RINGS, MAX_STREAKS } from "../consts/pool";
import { createTrail } from "./trail";

const ORIGIN: Effects.Vec = [0, 0];

function seedFor(seed: number): number {
  return seed ^ 0x9e37_79b9;
}

export function createEffectsWorld(seed: number): Effects.World {
  return {
    particles: Array.from({ length: MAX_PARTICLES }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      hue: 40,
    })),
    rings: Array.from({ length: MAX_RINGS }, () => ({ x: 0, y: 0, r: 0, life: 0 })),
    glows: Array.from({ length: MAX_GLOWS }, () => ({
      x: 0,
      y: 0,
      radius: 0,
      life: 0,
      decay: 1,
      tint: 0xffffff,
    })),
    streaks: Array.from({ length: MAX_STREAKS }, () => ({
      x: 0,
      y: 0,
      len: 0,
      dir: 1 as const,
      life: 0,
    })),
    ghosts: Array.from({ length: MAX_GHOSTS }, () => ({
      shoulder: ORIGIN,
      hip: ORIGIN,
      foot: ORIGIN,
      life: 0,
      tint: 0xffffff,
      width: 0,
    })),
    trails: { player: createTrail(), bot: createTrail() },
    shake: 0,
    blurTimer: { player: 0, bot: 0 },
    rng: createRng(seedFor(seed)),
  };
}

export function resetEffectsWorld(world: Effects.World, seed: number): void {
  for (const p of world.particles) p.life = 0;
  for (const r of world.rings) r.life = 0;
  for (const g of world.glows) g.life = 0;
  for (const s of world.streaks) s.life = 0;
  for (const g of world.ghosts) g.life = 0;
  world.trails = { player: createTrail(), bot: createTrail() };
  world.shake = 0;
  world.blurTimer = { player: 0, bot: 0 };
  world.rng = createRng(seedFor(seed));
}
