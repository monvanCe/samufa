import { describe, expect, it } from "vitest";
import { createEffectsWorld } from "./world";
import { addShake, contactBurst, emitAttackBlur, sparkBurst, spawnRing, victimGlow } from "./spawn";

const live = (w: Effects.World): number => w.particles.filter((p) => p.life > 0).length;

describe("sparkBurst", () => {
  it("çarpışmada en az 60, isabette en az 35 parçacık üretir", () => {
    const w = createEffectsWorld(42);
    sparkBurst(w, 10, 0, "clash", 1);
    expect(live(w)).toBeGreaterThanOrEqual(60);
    const h = createEffectsWorld(42);
    sparkBurst(h, 10, 0, "hit", 1);
    expect(live(h)).toBeGreaterThanOrEqual(35);
    expect(live(h)).toBeLessThan(live(w));
  });

  it("tüm parçacıklar temas noktasından başlar", () => {
    const w = createEffectsWorld(5);
    sparkBurst(w, 12, -34, "clash", 1.5);
    for (const p of w.particles.filter((q) => q.life > 0)) {
      expect([p.x, p.y]).toEqual([12, -34]);
    }
  });

  it("hız ölçekle büyür", () => {
    const a = createEffectsWorld(9);
    const b = createEffectsWorld(9);
    sparkBurst(a, 0, 0, "hit", 1);
    sparkBurst(b, 0, 0, "hit", 2);
    expect(Math.abs(b.particles[0]?.vx ?? 0)).toBeCloseTo(2 * Math.abs(a.particles[0]?.vx ?? 1));
  });

  it("aynı tohum ve konumda parçacıklar aynıdır", () => {
    const a = createEffectsWorld(7);
    const b = createEffectsWorld(7);
    sparkBurst(a, 3, -2, "hit", 1);
    sparkBurst(b, 3, -2, "hit", 1);
    expect(a.particles.map((p) => [p.vx, p.vy])).toEqual(b.particles.map((p) => [p.vx, p.vy]));
  });

  it("havuz dolunca yeni nesne üretmeden durur", () => {
    const w = createEffectsWorld(1);
    const size = w.particles.length;
    for (let i = 0; i < 6; i++) sparkBurst(w, 0, 0, "clash", 1);
    expect(w.particles.length).toBe(size);
    expect(live(w)).toBe(size);
  });
});

describe("contactBurst", () => {
  it("kıvılcım, halka ve iki ışık lekesi ekler", () => {
    const w = createEffectsWorld(1);
    contactBurst(w, [4, -50], "clash", 1);
    expect(live(w)).toBeGreaterThan(0);
    expect(w.rings.some((r) => r.life > 0)).toBe(true);
    const glows = w.glows.filter((g) => g.life > 0);
    expect(glows.length).toBe(2);
    expect(glows[0]?.radius).toBeLessThan(glows[1]?.radius ?? 0);
    expect(glows.every((g) => g.x === 4 && g.y === -50)).toBe(true);
  });

  it("vurulanın ışığı verilen tonla gelir", () => {
    const w = createEffectsWorld(1);
    victimGlow(w, [1, 2], 0x7fd4ff, 1);
    expect(w.glows.find((g) => g.life > 0)?.tint).toBe(0x7fd4ff);
  });
});

describe("spawnRing", () => {
  it("genişleyen halka ekler", () => {
    const w = createEffectsWorld(1);
    spawnRing(w, 0, 0);
    expect(w.rings.some((r) => r.life > 0)).toBe(true);
  });
});

describe("addShake", () => {
  it("daha büyük sarsıntıyı korur", () => {
    const w = createEffectsWorld(1);
    addShake(w, 9);
    addShake(w, 3);
    expect(w.shake).toBe(9);
  });
});

describe("emitAttackBlur", () => {
  const input = (facing: -1 | 1): Effects.BlurInput => ({
    side: "player",
    shoulder: [100, -150],
    hip: [90, -80],
    foot: [110, 0],
    facing,
    tint: 0xff6a5a,
    scale: 1,
  });

  it("hız çizgileri saldırı yönünün arkasında ve yataydır", () => {
    const w = createEffectsWorld(3);
    emitAttackBlur(w, input(1), 1 / 60);
    const streaks = w.streaks.filter((s) => s.life > 0);
    expect(streaks.length).toBeGreaterThan(0);
    for (const s of streaks) {
      expect(s.x).toBeLessThan(90);
      expect(s.dir).toBe(-1);
    }
    const left = createEffectsWorld(3);
    emitAttackBlur(left, input(-1), 1 / 60);
    for (const s of left.streaks.filter((q) => q.life > 0)) {
      expect(s.x).toBeGreaterThan(90);
      expect(s.dir).toBe(1);
    }
  });

  it("gölge görüntü bırakır ve aralıkla sınırlar", () => {
    const w = createEffectsWorld(3);
    emitAttackBlur(w, input(1), 1 / 120);
    const first = w.ghosts.filter((g) => g.life > 0).length;
    expect(first).toBe(1);
    emitAttackBlur(w, input(1), 1 / 120);
    expect(w.ghosts.filter((g) => g.life > 0).length).toBe(1);
    emitAttackBlur(w, input(1), 1 / 30);
    expect(w.ghosts.filter((g) => g.life > 0).length).toBe(2);
  });
});
