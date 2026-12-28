import { clamp, lerp } from "@app-shared/utils";

const INITIAL: Camera.State = { centerX: 5, centerY: -70, zoom: 1, rotation: 0 };

export function initialFightCamera(): Camera.State {
  return { ...INITIAL };
}

/** İki dövüşçüyü kadrajda tutan yumuşak takip ve yakınlaşma. */
export function computeFightCamera(input: Camera.Input): Camera.State {
  const gapWorld = Math.abs(input.botX - input.playerX);
  const midX = (input.playerX + input.botX) / 2;
  const k = 1 - 0.06 ** (input.dt * 60);
  const targetZoom = clamp(1.35 - gapWorld * 0.09, 0.82, 1.4);
  const sway = Math.sin(performance.now() / 900) * 0.04;
  const targetX = midX + sway;
  const targetY = -70;
  const targetRot = (input.prev.centerX - midX) * 0.0006;
  return {
    centerX: lerp(input.prev.centerX, targetX, k),
    centerY: lerp(input.prev.centerY, targetY, k),
    zoom: lerp(input.prev.zoom, targetZoom, k * 1.4),
    rotation: lerp(input.prev.rotation, targetRot, k),
  };
}

/** Dünya koordinatını ekran ölçeğine çevirir. */
export function worldUnitScale(viewWidth: number, zoom: number): number {
  return (viewWidth / 11) * zoom;
}
