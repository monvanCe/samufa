import type { Graphics } from "pixi.js";
import { TUNING } from "../consts/tuning";

export function drawHealthBars(g: Graphics, width: number, playerHp: number, botHp: number): void {
  g.clear();
  const pad = Math.max(12, width * 0.02);
  const barH = Math.max(10, Math.min(18, width * 0.012));
  const top = pad + 4;
  const barW = width * 0.38;

  const drawBar = (x: number, alignRight: boolean, hp: number, fill: number): void => {
    const w = barW;
    const bx = alignRight ? x - w : x;
    g.roundRect(bx, top, w, barH, barH / 2);
    g.fill({ color: 0x1a1f2e, alpha: 0.85 });
    const ratio = hp / TUNING.maxHp;
    const fw = Math.max(0, w * ratio);
    const fx = alignRight ? bx + (w - fw) : bx;
    if (fw > 0) {
      g.roundRect(fx, top, fw, barH, barH / 2);
      g.fill(fill);
    }
    g.stroke({ width: 1, color: 0xffffff, alpha: 0.12 });
  };

  drawBar(pad, false, playerHp, 0xe85d4c);
  drawBar(width - pad, true, botHp, 0x4a8fd4);
}
