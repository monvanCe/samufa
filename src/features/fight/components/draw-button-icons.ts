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
  g.clear();
  circleButton(g, c.cx, c.cy, c.r, active);
  const w = c.r * 0.38;
  const x0 = c.cx - direction * w * 0.25;
  g.moveTo(x0 + direction * w, c.cy);
  g.lineTo(x0 - direction * w * 0.55, c.cy - w * 0.55);
  g.lineTo(x0 - direction * w * 0.55, c.cy + w * 0.55);
  g.closePath();
  g.fill({ color: 0xffffff, alpha: active ? 0.95 : 0.75 });
}

/** Sağ üste bakan çapraz katana: kabza, kabza sargısı, siper (tsuba) ve hafif sivrilen bıçak. */
export function drawSwordButton(g: Graphics, c: FightUi.ButtonCircle, active: boolean): void {
  g.clear();
  circleButton(g, c.cx, c.cy, c.r, active);
  const alpha = active ? 1 : 0.88;
  const len = c.r * 1.5;
  const ux = Math.SQRT1_2;
  const uy = -Math.SQRT1_2;
  const nx = -uy;
  const ny = ux;
  const at = (t: number, n = 0): [number, number] => [
    c.cx + ux * len * t + nx * c.r * n,
    c.cy + uy * len * t + ny * c.r * n,
  ];
  const handleEnd = -0.25;
  const guard = -0.23;

  const [hx0, hy0] = at(-0.5);
  const [hx1, hy1] = at(handleEnd);
  g.moveTo(hx0, hy0);
  g.lineTo(hx1, hy1);
  g.stroke({ width: c.r * 0.2, color: 0x7a4a34, alpha, cap: "round" });
  for (const t of [-0.44, -0.37, -0.3]) {
    const [ax, ay] = at(t, -0.07);
    const [bx, by] = at(t, 0.07);
    g.moveTo(ax, ay);
    g.lineTo(bx, by);
    g.stroke({ width: c.r * 0.035, color: 0xe8a13a, alpha, cap: "round" });
  }

  const [gx0, gy0] = at(guard, -0.27);
  const [gx1, gy1] = at(guard, 0.27);
  g.moveTo(gx0, gy0);
  g.lineTo(gx1, gy1);
  g.stroke({ width: c.r * 0.11, color: 0xc9a04a, alpha, cap: "round" });

  const [bl, bt] = at(guard + 0.03, -0.09);
  const [br, bb] = at(guard + 0.03, 0.09);
  const [mx, my] = at(0.28, -0.055);
  const [tipX, tipY] = at(0.5, 0.02);
  g.poly([bl, bt, mx, my, tipX, tipY, br, bb]);
  g.fill({ color: 0xd8dce8, alpha });
  const [sx, sy] = at(guard + 0.04);
  g.moveTo(sx, sy);
  g.lineTo(tipX, tipY);
  g.stroke({ width: c.r * 0.03, color: 0xffffff, alpha: alpha * 0.9, cap: "round" });
}

export function drawRestartButton(g: Graphics, c: FightUi.ButtonCircle, active: boolean): void {
  g.clear();
  circleButton(g, c.cx, c.cy, c.r, active);
  const s = c.r * 0.42;
  const radius = s * 0.65;
  const start = Math.PI * 0.15;
  g.moveTo(c.cx + radius * Math.cos(start), c.cy + radius * Math.sin(start));
  g.arc(c.cx, c.cy, radius, start, Math.PI * 1.65);
  g.stroke({ width: s * 0.22, color: 0xffffff, alpha: active ? 0.95 : 0.78, cap: "round" });
  const tipX = c.cx + radius * Math.cos(start);
  const tipY = c.cy + radius * Math.sin(start);
  g.moveTo(tipX, tipY);
  g.lineTo(tipX + s * 0.55, tipY - s * 0.08);
  g.lineTo(tipX + s * 0.12, tipY - s * 0.6);
  g.fill({ color: 0xffffff, alpha: active ? 0.95 : 0.78 });
}
