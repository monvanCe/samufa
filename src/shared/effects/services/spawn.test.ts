import { describe, expect, it } from "vitest";
import { createEffectsWorld, resetEffectsWorld } from "./world";
import { sparkBurst, spawnRing } from "./spawn";

describe("sparkBurst", () => {
  it("clash ve isabet için parçacık üretir", () => {
    const w = createEffectsWorld(42);
    sparkBurst(w, 10, 0, "clash");
    const clashCount = w.particles.filter((p) => p.life > 0).length;
    resetEffectsWorld(w, 42);
    sparkBurst(w, 10, 0, "hit");
    const hitCount = w.particles.filter((p) => p.life > 0).length;
    expect(clashCount).toBeGreaterThan(hitCount);
    expect(hitCount).toBeGreaterThan(0);
  });

  it("aynı tohum ve konumda parçacıklar aynıdır", () => {
    const a = createEffectsWorld(7);
    const b = createEffectsWorld(7);
    sparkBurst(a, 3, -2, "hit");
    sparkBurst(b, 3, -2, "hit");
    const pa = a.particles.filter((p) => p.life > 0);
    const pb = b.particles.filter((p) => p.life > 0);
    expect(pa.length).toBe(pb.length);
    for (let i = 0; i < pa.length; i++) {
      expect(pa[i]?.vx).toBe(pb[i]?.vx);
      expect(pa[i]?.vy).toBe(pb[i]?.vy);
    }
  });
});

describe("spawnRing", () => {
  it("genişleyen halka ekler", () => {
    const w = createEffectsWorld(1);
    spawnRing(w, 0, 0);
    expect(w.rings.some((r) => r.life > 0)).toBe(true);
  });
});
