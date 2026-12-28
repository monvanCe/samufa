import { describe, expect, it } from "vitest";
import { createEffectsWorld } from "./world";
import { sparkBurst } from "./spawn";
import { shakeOffset, updateEffects } from "./update";

describe("updateEffects", () => {
  it("parçacık ömrü azalır", () => {
    const w = createEffectsWorld(3);
    sparkBurst(w, 0, 0, "hit");
    const before = w.particles.find((p) => p.life > 0)?.life ?? 0;
    updateEffects(w, 0.05);
    const after = w.particles.find((p) => p.life > 0)?.life ?? 0;
    expect(after).toBeLessThan(before);
  });

  it("sarsıntı zamanla sönümlenir", () => {
    const w = createEffectsWorld(1);
    w.shake = 10;
    updateEffects(w, 1 / 30);
    expect(w.shake).toBeLessThan(10);
    const off = shakeOffset(w, 100);
    expect(Math.abs(off.x) + Math.abs(off.y)).toBeGreaterThan(0);
  });
});
