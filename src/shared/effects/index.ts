export { MAX_PARTICLES, MAX_RINGS, TRAIL_POINTS } from "./consts/pool";
export { drawEffects } from "./services/draw-effects";
export { addFlash, addShake, spawnRing, sparkBurst } from "./services/spawn";
export {
  maybePushSwordTrail,
  resetTrailCooldown,
  shakeOffset,
  updateEffects,
} from "./services/update";
export { createEffectsWorld, resetEffectsWorld } from "./services/world";
