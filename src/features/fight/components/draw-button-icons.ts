import type { Graphics } from "pixi.js";

const IDLE_FILL = 0x1a2138;
const ACTIVE_FILL = 0x4a6aa8;
const IDLE_STROKE = 0xffffff;

function circleButton(g: Graphics, cx: number, cy: number, r: number, active: boolean): void {
  g.circle(cx, cy, r);
  g.fill({ color: active ? ACTIVE_FILL : IDLE_FILL, alpha: 0.92 });
  g.circle(cx, cy, r);
  g.stroke({ width: 2, color: IDLE_STROKE, alpha: active ? 0.65 : 0.22 });
}

export function drawArrowButton(
  g: Graphics,
  c: FightUi.ButtonCircle,
  direction: -1 | 1,
  active: boolean,
): void {
  circleButton(g, c.cx, c.cy, c.r, active);
  const w = c.r * 0.38;
  const x0 = c.cx - direction * w * 0.25;
  g.moveTo(x0 + direction * w, c.cy);
  g.lineTo(x0 - direction * w * 0.55, c.cy - w * 0.55);
  g.lineTo(x0 - direction * w * 0.55, c.cy + w * 0.55);
  g.closePath();
  g.fill({ color: 0xffffff, alpha: active ? 0.95 : 0.75 });
}

export function drawSwordButton(g: Graphics, c: FightUi.ButtonCircle, active: boolean): void {
  circleButton(g, c.cx, c.cy, c.r, active);
  const s = c.r * 0.42;
  g.roundRect(c.cx - s * 0.15, c.cy - s * 0.9, s * 0.3, s * 1.15, s * 0.08);
  g.fill({ color: 0xd8dce8, alpha: active ? 1 : 0.85 });
  g.moveTo(c.cx, c.cy - s * 0.75);
  g.lineTo(c.cx, c.cy + s * 0.55);
  g.stroke({ width: s * 0.14, color: 0xa8c0ff, alpha: active ? 1 : 0.8, cap: "round" });
}

export function drawRestartButton(g: Graphics, c: FightUi.ButtonCircle, active: boolean): void {
  circleButton(g, c.cx, c.cy, c.r, active);
  const s = c.r * 0.42;
  g.arc(c.cx, c.cy, s * 0.65, Math.PI * 0.15, Math.PI * 1.65);
  g.stroke({ width: s * 0.22, color: 0xffffff, alpha: active ? 0.95 : 0.78, cap: "round" });
  const tipX = c.cx + s * 0.62 * Math.cos(Math.PI * 0.15);
  const tipY = c.cy + s * 0.62 * Math.sin(Math.PI * 0.15);
  g.moveTo(tipX, tipY);
  g.lineTo(tipX + s * 0.35, tipY - s * 0.05);
  g.lineTo(tipX + s * 0.08, tipY - s * 0.38);
  g.fill({ color: 0xffffff, alpha: active ? 0.95 : 0.78 });
}
