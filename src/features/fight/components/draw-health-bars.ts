import type { Graphics } from "pixi.js";
import { TUNING } from "../consts/tuning";

/** Barların ve altındaki isim yazılarının yerleşimi; ortada yeniden başlat düğmesine boşluk bırakır. */
export function healthBarMetrics(
  width: number,
  height: number,
  centerGap: number,
): FightUi.HealthBarMetrics {
  const pad = Math.max(12, width * 0.02);
  const barH = Math.max(12, Math.min(18, width * 0.012));
  const top = pad + 4;
  const barW = Math.min(width * 0.4, (width - pad * 2 - centerGap) / 2);
  return {
    pad,
    top,
    barW,
    barH,
    labelY: top + barH + 4,
    labelSize: Math.max(14, Math.min(20, Math.min(width, height) * 0.03)),
  };
}

export function drawHealthBars(
  g: Graphics,
  metrics: FightUi.HealthBarMetrics,
  width: number,
  playerHp: number,
  botHp: number,
): void {
  g.clear();
  const { pad, top, barW, barH } = metrics;

  const drawBar = (x: number, alignRight: boolean, hp: number, fill: number): void => {
    const bx = alignRight ? x - barW : x;
    g.roundRect(bx, top, barW, barH, barH / 2);
    g.fill({ color: 0x1a1f2e, alpha: 0.85 });
    const fw = Math.max(0, barW * (hp / TUNING.maxHp));
    const fx = alignRight ? bx + (barW - fw) : bx;
    if (fw > 0) {
      g.roundRect(fx, top, fw, barH, barH / 2);
      g.fill(fill);
    }
    g.roundRect(bx, top, barW, barH, barH / 2);
    g.stroke({ width: 1, color: 0xffffff, alpha: 0.12 });
  };

  drawBar(pad, false, playerHp, 0xe85d4c);
  drawBar(width - pad, true, botHp, 0x4a8fd4);
}
