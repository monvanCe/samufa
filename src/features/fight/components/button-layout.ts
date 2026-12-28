import { clamp } from "@app-shared/utils";

/** Dokunmatikte en küçük düğme çapı 64 px; yarıçap bunun üstünde tutulur. */
export const MIN_BUTTON_RADIUS = 34;

/** Dokunmatik düğmelerin ve sonuç ekranının yerleşimini ekran boyutuna göre hesaplar. */
export function layoutFightButtons(viewWidth: number, viewHeight: number): FightUi.ButtonLayout {
  const short = Math.min(viewWidth, viewHeight);
  const r = clamp(short * 0.06, MIN_BUTTON_RADIUS, 52);
  const margin = Math.max(12, short * 0.03);
  const attackR = r * 1.2;
  const restartR = Math.max(MIN_BUTTON_RADIUS, r * 0.8);

  const left = { cx: margin + r, cy: viewHeight - margin - r, r };
  const right = { cx: left.cx + r * 2 + Math.max(10, r * 0.3), cy: left.cy, r };
  const attack = {
    cx: viewWidth - margin - attackR,
    cy: viewHeight - margin - attackR,
    r: attackR,
  };
  const restart = { cx: viewWidth / 2, cy: margin + restartR, r: restartR };

  const buttonsTop = Math.min(left.cy - r, attack.cy - attackR);
  const resultWidth = clamp(viewWidth * 0.6, 220, 300);
  return {
    left,
    right,
    attack,
    restart,
    resultRestart: { cx: viewWidth / 2, cy: viewHeight / 2, width: resultWidth, height: 72 },
    resultTitle: { x: viewWidth / 2, y: viewHeight / 2 - 84 },
    groundY: Math.min(viewHeight * 0.72, buttonsTop - 12),
  };
}
