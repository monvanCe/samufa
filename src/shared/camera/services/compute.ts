import { clamp, lerp } from "@app-shared/utils";

const INITIAL: Camera.State = {
  centerX: 5,
  centerY: -70,
  zoom: 1,
  rotation: 0,
  baseZoom: 1,
  baseRotation: 0,
};

/** İki dövüşçünün kenarındaki gövde, kılıç ve boşluk payı (dünya birimi). */
const FIT_PAD_UNITS = 2.2;

/** Gövde ölçeği ekran yüksekliğinin bu oranını aşmaz (tasarım pikseli başına). */
const MAX_SCALE_PER_HEIGHT = 0.0022;

const MIN_ZOOM = 0.25;

/** Darbe ve ölüm yakınlaşmasında dövüşçülerin kenarında kalması gereken en küçük pay (dünya birimi). */
const FRAME_PAD_UNITS = 1.4;

/** Kafa ve miğfer boynuzu zeminin üstünde en fazla bu kadar yüksek sayılır (tasarım pikseli). */
const FIGHTER_HEIGHT_PX = 230;

/** Zemin çizgisi ekran yüksekliğinin en çok bu oranında durur. */
const GROUND_HEIGHT_RATIO = 0.72;

export function initialFightCamera(): Camera.State {
  return { ...INITIAL };
}

/** Kadraja sığan en büyük gövde ölçeği; dar ekranda genişlik, alçak ekranda yükseklik sınırlar. */
export function fitFightZoom(
  viewWidth: number,
  viewHeight: number,
  gapWorld: number,
  pxPerUnit: number,
): number {
  const byWidth = viewWidth / ((gapWorld + FIT_PAD_UNITS) * pxPerUnit);
  const byHeight = viewHeight * MAX_SCALE_PER_HEIGHT;
  return Math.max(MIN_ZOOM, Math.min(byWidth, byHeight));
}

/** Yakınlaşma tepkisinin dövüşçüleri kadrajdan çıkarmayacağı en büyük ölçek. */
function frameLimitZoom(
  viewWidth: number,
  viewHeight: number,
  gapWorld: number,
  pxPerUnit: number,
): number {
  const byWidth = viewWidth / ((gapWorld + FRAME_PAD_UNITS) * pxPerUnit);
  const byHeight = (viewHeight * GROUND_HEIGHT_RATIO) / FIGHTER_HEIGHT_PX;
  return Math.min(byWidth, byHeight);
}

function attackPulse(phase: Fight.Phase): number {
  return phase === "attack" ? 1 : 0;
}

/**
 * İki dövüşçüyü kadrajda tutan yumuşak takip ve yakınlaşma.
 * Darbe ve ölüm tepkisi yumuşatmanın dışında doğrudan uygulanır; böylece ilk karede hissedilir.
 */
export function computeFightCamera(input: Camera.Input): Camera.State {
  const gapWorld = Math.abs(input.botX - input.playerX);
  const midX = (input.playerX + input.botX) / 2;
  const k = 1 - 0.06 ** (input.dt * 60);
  let targetZoom = fitFightZoom(input.viewWidth, input.viewHeight, gapWorld, input.pxPerUnit);
  targetZoom += attackPulse(input.playerPhase) * 0.04 + attackPulse(input.botPhase) * 0.03;
  const sway = input.reducedMotion ? 0 : Math.sin(performance.now() / 900) * 0.04;
  const targetX = midX + sway;
  const targetY = -70;
  const targetRot = input.reducedMotion
    ? 0
    : clamp((input.prev.centerX - midX) * 0.0006, -0.06, 0.06);

  const baseZoom = lerp(input.prev.baseZoom, targetZoom, k * 1.4);
  const baseRotation = lerp(input.prev.baseRotation, targetRot, k);
  const pulse = input.reducedMotion ? 0 : input.feel.zoomPulse;
  const limit = frameLimitZoom(input.viewWidth, input.viewHeight, gapWorld, input.pxPerUnit);
  const zoom = Math.min(baseZoom * (1 + input.feel.deathZoom + pulse), Math.max(baseZoom, limit));
  return {
    centerX: lerp(input.prev.centerX, targetX, k),
    centerY: lerp(input.prev.centerY, targetY, k),
    zoom,
    rotation: baseRotation + (input.reducedMotion ? 0 : input.feel.rotPulse),
    baseZoom,
    baseRotation,
  };
}

/** Dünya birimini ekran pikseline çevirir. */
export function worldUnitScale(zoom: number, pxPerUnit: number): number {
  return zoom * pxPerUnit;
}
