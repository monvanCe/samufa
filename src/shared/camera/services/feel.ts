/** Darbe yatması üst sınırı: 3 derece. */
const MAX_ROT = (3 * Math.PI) / 180;

/** Darbe yakınlaşması ve yatması bu sürede (saniye) neredeyse tamamen söner: ~4τ ≈ 400 ms. */
const PULSE_TAU = 0.1;
const DEATH_ZOOM_RATE = 5;

export const CLASH_ZOOM = 0.12;
export const HIT_ZOOM = 0.08;
export const DEATH_ZOOM = 0.3;
const CLASH_TILT = (2.5 * Math.PI) / 180;
const HIT_TILT = (1.5 * Math.PI) / 180;

export function createCameraFeel(): Camera.Feel {
  return { zoomPulse: 0, rotPulse: 0, deathZoom: 0, deathTarget: 0 };
}

export function resetCameraFeel(feel: Camera.Feel): void {
  feel.zoomPulse = 0;
  feel.rotPulse = 0;
  feel.deathZoom = 0;
  feel.deathTarget = 0;
}

function clampRot(v: number): number {
  return Math.max(-MAX_ROT, Math.min(MAX_ROT, v));
}

/**
 * Vuruş / çarpışma / ölüm tepkisi; hareket azaltılmışsa yalnızca ölüm yakınlaşması kalır.
 * `tilt` yatma yönünü seçer (-1 sola, 1 sağa).
 */
export function reactCamera(
  feel: Camera.Feel,
  kind: Camera.ReactionKind,
  reducedMotion: boolean,
  tilt: -1 | 1 = 1,
): void {
  if (kind === "death") {
    feel.deathTarget = DEATH_ZOOM;
    return;
  }
  if (reducedMotion) return;
  if (kind === "clash") {
    feel.zoomPulse = Math.max(feel.zoomPulse, CLASH_ZOOM);
    feel.rotPulse = clampRot(tilt * CLASH_TILT);
    return;
  }
  if (kind === "hit") {
    feel.zoomPulse = Math.max(feel.zoomPulse, HIT_ZOOM);
    feel.rotPulse = clampRot(tilt * HIT_TILT);
    return;
  }
  feel.zoomPulse = Math.max(feel.zoomPulse, 0.03);
}

export function advanceCameraFeel(feel: Camera.Feel, dt: number): void {
  const decay = Math.exp(-dt / PULSE_TAU);
  feel.zoomPulse *= decay;
  feel.rotPulse *= decay;
  feel.deathZoom += (feel.deathTarget - feel.deathZoom) * (1 - Math.exp(-dt * DEATH_ZOOM_RATE));
}
