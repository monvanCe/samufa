import { createRng } from "@app-shared/utils";
import { MAX_PARTICLES, MAX_RINGS, TRAIL_POINTS } from "../consts/pool";
import { resetTrailCooldown } from "./update";

function emptyTrails(): Effects.Trails {
  const make = (): Effects.TrailPoint[] =>
    Array.from({ length: TRAIL_POINTS }, () => ({ x: 0, y: 0, life: 0 }));
  return { player: make(), bot: make(), playerHead: 0, botHead: 0 };
}

export function createEffectsWorld(seed: number): Effects.World {
  const rng = createRng(seed ^ 0x9e37_79b9);
  return {
    particles: Array.from({ length: MAX_PARTICLES }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      hue: 40,
      sat: 100,
    })),
    rings: Array.from({ length: MAX_RINGS }, () => ({ x: 0, y: 0, r: 0, life: 0 })),
    trails: emptyTrails(),
    flash: 0,
    shake: 0,
    rng,
  };
}

export function resetEffectsWorld(world: Effects.World, seed: number): void {
  for (const p of world.particles) p.life = 0;
  for (const r of world.rings) r.life = 0;
  const trails = emptyTrails();
  world.trails = trails;
  world.flash = 0;
  world.shake = 0;
  world.rng = createRng(seed ^ 0x9e37_79b9);
  resetTrailCooldown();
}
