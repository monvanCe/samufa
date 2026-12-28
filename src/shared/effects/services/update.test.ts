import { describe, expect, it } from "vitest";
import { createEffectsWorld, resetEffectsWorld } from "./world";
import { addShake, contactBurst, emitAttackBlur, sparkBurst } from "./spawn";
import { shakeOffset, updateEffects } from "./update";

const VIEW: Effects.ViewMetrics = { scale: 1, groundY: 0 };

describe("updateEffects", () => {
  it("parçacık ömrü azalır ve yerçekimiyle aşağı çekilir", () => {
    const w = createEffectsWorld(3);
    sparkBurst(w, 0, -60, "hit", 1);
    const p = w.particles.find((q) => q.life > 0);
    const before = { life: p?.life ?? 0, vy: p?.vy ?? 0 };
    updateEffects(w, 0.05, VIEW);
    expect(p?.life).toBeLessThan(before.life);
    expect(p?.vy).toBeGreaterThan(before.vy);
  });

  it("zeminden sekip yerin altına inmez", () => {
    const w = createEffectsWorld(3);
    sparkBurst(w, 0, -2, "clash", 1);
    for (let i = 0; i < 20; i++) updateEffects(w, 1 / 60, VIEW);
    expect(w.particles.every((q) => q.life <= 0 || q.y <= VIEW.groundY)).toBe(true);
  });

  it("ışık, halka, çizgi ve gölge zamanla söner", () => {
    const w = createEffectsWorld(1);
    contactBurst(w, [0, -50], "hit", 1);
    emitAttackBlur(
      w,
      {
        side: "bot",
        shoulder: [0, -100],
        hip: [0, -60],
        foot: [0, 0],
        facing: -1,
        tint: 1,
        scale: 1,
      },
      1,
    );
    for (let i = 0; i < 90; i++) updateEffects(w, 1 / 60, VIEW);
    expect(w.glows.every((g) => g.life <= 0)).toBe(true);
    expect(w.rings.every((r) => r.life <= 0)).toBe(true);
    expect(w.streaks.every((s) => s.life <= 0)).toBe(true);
    expect(w.ghosts.every((g) => g.life <= 0)).toBe(true);
    expect(w.particles.every((p) => p.life <= 0)).toBe(true);
  });

  it("çekirdek ışık halesinden hızlı söner", () => {
    const w = createEffectsWorld(1);
    contactBurst(w, [0, -50], "clash", 1);
    updateEffects(w, 0.1, VIEW);
    const [core, halo] = w.glows;
    expect(core?.life ?? 1).toBeLessThan(halo?.life ?? 0);
  });

  it("sarsıntı zamanla sönümlenir", () => {
    const w = createEffectsWorld(1);
    addShake(w, 10);
    updateEffects(w, 1 / 30, VIEW);
    expect(w.shake).toBeLessThan(10);
    const off = shakeOffset(w, 100);
    expect(Math.abs(off.x) + Math.abs(off.y)).toBeGreaterThan(0);
  });

  it("sıfırlama her havuzu boşaltır", () => {
    const w = createEffectsWorld(1);
    contactBurst(w, [0, 0], "clash", 1);
    addShake(w, 5);
    resetEffectsWorld(w, 1);
    expect(w.particles.every((p) => p.life <= 0)).toBe(true);
    expect(w.glows.every((g) => g.life <= 0)).toBe(true);
    expect(w.shake).toBe(0);
    expect(shakeOffset(w, 0)).toEqual({ x: 0, y: 0 });
  });
});
