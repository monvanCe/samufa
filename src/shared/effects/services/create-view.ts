import { BufferImageSource, Container, Graphics, Sprite, Texture } from "pixi.js";
import { MAX_GLOWS } from "../consts/pool";
import { radialGlowPixels } from "./glow-texture";
import { trailPairs } from "./trail";

const GLOW_TEXTURE_SIZE = 64;
const SPARK_OUTER = 0xffb02e;
const SPARK_MID = 0xffe066;
const SPARK_CORE = 0xffffff;
const TRAIL_COLOR = 0xcfd8e6;
const TRAIL_CORE = 0xf2f6ff;
const STREAK_COLOR = 0xaabee6;
const STREAK_LENGTH_FACTOR = 0.035;

function mixColor(a: number, b: number, t: number): number {
  const k = Math.max(0, Math.min(1, t));
  const r = ((a >> 16) & 0xff) * (1 - k) + ((b >> 16) & 0xff) * k;
  const g = ((a >> 8) & 0xff) * (1 - k) + ((b >> 8) & 0xff) * k;
  const bl = (a & 0xff) * (1 - k) + (b & 0xff) * k;
  return (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(bl);
}

function lerpVec(a: Effects.Vec, b: Effects.Vec, t: number): Effects.Vec {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function drawTrails(g: Graphics, world: Effects.World): void {
  g.clear();
  for (const side of ["player", "bot"] as const) {
    for (const [a, b] of trailPairs(world.trails[side])) {
      const life = (a.life + b.life) / 2;
      g.poly([...a.base, ...a.tip, ...b.tip, ...b.base]);
      g.fill({ color: TRAIL_COLOR, alpha: life * 0.3 });
      const am = lerpVec(a.base, a.tip, 0.5);
      const bm = lerpVec(b.base, b.tip, 0.5);
      g.poly([...am, ...a.tip, ...b.tip, ...bm]);
      g.fill({ color: TRAIL_CORE, alpha: life * 0.4 });
    }
  }
}

function drawBlur(g: Graphics, world: Effects.World, S: number): void {
  g.clear();
  for (const o of world.ghosts) {
    if (o.life <= 0) continue;
    g.moveTo(o.shoulder[0], o.shoulder[1] - 20 * S);
    g.lineTo(o.shoulder[0], o.shoulder[1]);
    g.lineTo(o.hip[0], o.hip[1]);
    g.lineTo(o.foot[0], o.foot[1]);
    g.stroke({ width: o.width, color: o.tint, alpha: o.life * 0.12, cap: "round", join: "round" });
  }
  for (const s of world.streaks) {
    if (s.life <= 0) continue;
    g.moveTo(s.x, s.y);
    g.lineTo(s.x + s.dir * s.len, s.y);
    g.stroke({ width: 1.5 * S, color: STREAK_COLOR, alpha: s.life * 0.4, cap: "round" });
  }
}

function drawSparks(g: Graphics, world: Effects.World, S: number): void {
  g.clear();
  for (const r of world.rings) {
    if (r.life <= 0) continue;
    g.circle(r.x, r.y, r.r * S);
    g.stroke({ width: 2 * S, color: 0xffe1aa, alpha: r.life });
  }
  for (const p of world.particles) {
    if (p.life <= 0) continue;
    const tx = p.x - p.vx * STREAK_LENGTH_FACTOR;
    const ty = p.y - p.vy * STREAK_LENGTH_FACTOR;
    const young = p.life / p.maxLife;
    const mid = mixColor(SPARK_OUTER, SPARK_MID, (p.hue - 28) / 24);
    g.moveTo(p.x, p.y);
    g.lineTo(tx, ty);
    g.stroke({ width: 6 * S, color: mid, alpha: p.life * 0.35, cap: "round" });
    g.moveTo(p.x, p.y);
    g.lineTo(tx, ty);
    g.stroke({
      width: 2 * S,
      color: mixColor(SPARK_MID, SPARK_CORE, 1 - young * 0.5),
      alpha: Math.min(1, p.life * 3),
      cap: "round",
    });
  }
}

export interface EffectsView {
  /** Gövdelerin altı: gölge görüntü ve hız çizgileri. */
  back: Container;
  /** Gövdelerin üstü, kılıcın altı: kılıç izi şeridi. */
  trail: Container;
  /** Kılıcın üstü: ışık, halka, kıvılcım. */
  front: Container;
  draw(world: Effects.World, pixelScale: number): void;
  destroy(): void;
}

/** Tüm Graphics/Sprite/Texture nesnelerini bir kez üretir; kare başına yalnızca yeniden çizer. */
export function createEffectsView(): EffectsView {
  const texture = new Texture({
    source: new BufferImageSource({
      resource: radialGlowPixels(GLOW_TEXTURE_SIZE),
      width: GLOW_TEXTURE_SIZE,
      height: GLOW_TEXTURE_SIZE,
      format: "rgba8unorm",
      alphaMode: "premultiplied-alpha",
    }),
  });

  const back = new Container();
  const blurGfx = new Graphics();
  blurGfx.blendMode = "add";
  back.addChild(blurGfx);

  const trail = new Container();
  const trailGfx = new Graphics();
  trailGfx.blendMode = "add";
  trail.addChild(trailGfx);

  const front = new Container();
  const glowLayer = new Container();
  const glowSprites = Array.from({ length: MAX_GLOWS }, () => {
    const sprite = new Sprite(texture);
    sprite.anchor.set(0.5);
    sprite.blendMode = "add";
    sprite.visible = false;
    glowLayer.addChild(sprite);
    return sprite;
  });
  const sparkGfx = new Graphics();
  sparkGfx.blendMode = "add";
  front.addChild(glowLayer, sparkGfx);

  for (const node of [back, trail, front]) node.eventMode = "none";

  return {
    back,
    trail,
    front,
    draw(world, S): void {
      drawBlur(blurGfx, world, S);
      drawTrails(trailGfx, world);
      drawSparks(sparkGfx, world, S);
      world.glows.forEach((glow, i) => {
        const sprite = glowSprites[i];
        if (!sprite) return;
        sprite.visible = glow.life > 0;
        if (!sprite.visible) return;
        sprite.position.set(glow.x, glow.y);
        sprite.width = sprite.height = glow.radius * 2;
        sprite.tint = glow.tint;
        sprite.alpha = Math.min(1, glow.life);
      });
    },
    destroy(): void {
      back.destroy({ children: true });
      trail.destroy({ children: true });
      front.destroy({ children: true });
      texture.destroy(true);
    },
  };
}
