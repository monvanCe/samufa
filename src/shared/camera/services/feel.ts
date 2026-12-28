const MAX_ROT = (3 * Math.PI) / 180;

export function createCameraFeel(): Camera.Feel {
  return { zoomPulse: 0, rotPulse: 0, deathZoom: 0 };
}

export function resetCameraFeel(feel: Camera.Feel): void {
  feel.zoomPulse = 0;
  feel.rotPulse = 0;
  feel.deathZoom = 0;
}

/** Vuruş / çarpışma / ölüm tepkisi; hareket azaltılmışsa yalnızca ölüm yakınlaşması kalır. */
export function reactCamera(
  feel: Camera.Feel,
  kind: Camera.ReactionKind,
  reducedMotion: boolean,
): void {
  if (kind === "death") {
    feel.deathZoom = Math.max(feel.deathZoom, 0.22);
    return;
  }
  if (reducedMotion) return;
  if (kind === "clash") {
    feel.zoomPulse = Math.max(feel.zoomPulse, 0.16);
    feel.rotPulse = clampRot(feel.rotPulse + 0.035);
    return;
  }
  if (kind === "hit") {
    feel.zoomPulse = Math.max(feel.zoomPulse, 0.12);
    feel.rotPulse = clampRot(feel.rotPulse + 0.02);
    return;
  }
  if (kind === "approach") {
    feel.zoomPulse = Math.max(feel.zoomPulse, 0.05);
  }
}

function clampRot(v: number): number {
  return Math.max(-MAX_ROT, Math.min(MAX_ROT, v));
}

export function advanceCameraFeel(feel: Camera.Feel, dt: number): void {
  const decay = 0.06 ** (dt * 60);
  feel.zoomPulse *= decay;
  feel.rotPulse *= decay;
  feel.deathZoom *= 0.998 ** (dt * 60);
}
