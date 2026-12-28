import { clamp } from "@app-shared/utils";

export interface ButtonCircle {
  cx: number;
  cy: number;
  r: number;
}

export interface FightButtonLayout {
  left: ButtonCircle;
  right: ButtonCircle;
  attack: ButtonCircle;
  restart: ButtonCircle;
}

/** Dokunmatik düğmelerin merkezlerini ekran boyutuna göre hesaplar. */
export function layoutFightButtons(viewWidth: number, viewHeight: number): FightButtonLayout {
  const r = clamp(Math.min(viewWidth, viewHeight) * 0.055, 26, 54);
  const margin = r * 1.35;
  const rowY = viewHeight - margin - r;
  const gap = r * 2.35;
  const startX = viewWidth * 0.5 - gap;
  return {
    left: { cx: startX, cy: rowY, r },
    right: { cx: startX + gap, cy: rowY, r },
    attack: { cx: startX + gap * 2, cy: rowY, r },
    restart: { cx: viewWidth - margin - r, cy: rowY, r },
  };
}
