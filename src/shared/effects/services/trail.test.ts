import { describe, expect, it } from "vitest";
import { decayTrails, MAX_SWEEP_STEP, sweepSegments, trailPairs, updateSwordTrail } from "./trail";
import { createEffectsWorld } from "./world";
import { TRAIL_POINTS } from "../consts/pool";

const at = (angle: number, bx = 0, by = 0, len = 100): Effects.Segment => ({
  base: [bx, by],
  tip: [bx + Math.cos(angle) * len, by + Math.sin(angle) * len],
});

const angle = (s: Effects.Segment): number =>
  Math.atan2(s.tip[1] - s.base[1], s.tip[0] - s.base[0]);

describe("sweepSegments", () => {
  it("önceki konum yoksa yalnızca yeni konumu verir", () => {
    const next = at(0.5);
    expect(sweepSegments(null, next)).toEqual([next]);
  });

  it("hızlı dönüşte ara konumlar üretir ve açı adımı sınırı aşılmaz", () => {
    const prev = at(-2.8);
    const next = at(-0.15);
    const out = sweepSegments(prev, next);
    expect(out.length).toBeGreaterThan(10);
    expect(out[out.length - 1]).toBe(next);
    let last = angle(prev);
    for (const s of out) {
      expect(Math.abs(angle(s) - last)).toBeLessThanOrEqual(MAX_SWEEP_STEP + 1e-6);
      last = angle(s);
    }
  });

  it("ara konumların boyu korunur ve kabza kayar", () => {
    const out = sweepSegments(at(0, 0, 0), at(1, 20, 0, 100));
    for (const s of out) {
      expect(Math.hypot(s.tip[0] - s.base[0], s.tip[1] - s.base[1])).toBeCloseTo(100, 4);
    }
    expect(out[0]?.base[0]).toBeGreaterThan(0);
  });

  it("açıyı en kısa yoldan (π sınırını geçerek) böler", () => {
    const out = sweepSegments(at(3.0), at(-3.0));
    expect(out.length).toBeLessThan(5);
  });

  it("kare hızı ne olursa olsun aynı toplam yay kapsanır", () => {
    const fast = sweepSegments(at(-2.8), at(-0.15));
    const slowSteps = [at(-2.8), at(-2.0), at(-1.0), at(-0.15)];
    let count = 0;
    for (let i = 1; i < slowSteps.length; i++) {
      count += sweepSegments(slowSteps[i - 1] ?? null, slowSteps[i] ?? at(0)).length;
    }
    expect(count).toBeGreaterThanOrEqual(fast.length - 1);
  });
});

describe("kılıç izi", () => {
  it("vuruş boyunca bağlı şerit çiftleri oluşur", () => {
    const w = createEffectsWorld(1);
    updateSwordTrail(w, "player", at(-2.8));
    updateSwordTrail(w, "player", at(-1.0));
    updateSwordTrail(w, "player", at(-0.15));
    expect(trailPairs(w.trails.player).length).toBeGreaterThan(10);
  });

  it("yeni vuruş eski vuruşa bağlanmaz", () => {
    const w = createEffectsWorld(1);
    updateSwordTrail(w, "bot", at(0));
    updateSwordTrail(w, "bot", at(0.5));
    const first = trailPairs(w.trails.bot).length;
    updateSwordTrail(w, "bot", null);
    updateSwordTrail(w, "bot", at(2));
    expect(trailPairs(w.trails.bot).length).toBe(first);
  });

  it("vuruş bitince yaklaşık 150 ms içinde söner", () => {
    const w = createEffectsWorld(1);
    updateSwordTrail(w, "player", at(-2.8));
    updateSwordTrail(w, "player", at(-0.15));
    updateSwordTrail(w, "player", null);
    decayTrails(w, 0.1);
    expect(w.trails.player.samples.some((s) => s.life > 0)).toBe(true);
    decayTrails(w, 0.06);
    expect(w.trails.player.samples.every((s) => s.life <= 0)).toBe(true);
  });

  it("halka tampon dolunca en eski örneklerin üzerine yazar", () => {
    const w = createEffectsWorld(1);
    for (let i = 0; i < 120; i++) updateSwordTrail(w, "player", at(i * 0.05));
    expect(w.trails.player.samples.length).toBe(TRAIL_POINTS);
    expect(trailPairs(w.trails.player).length).toBeLessThanOrEqual(TRAIL_POINTS - 1);
  });
});
