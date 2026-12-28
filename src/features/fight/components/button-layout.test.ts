import { describe, expect, it } from "vitest";
import { layoutFightButtons } from "./button-layout";

describe("layoutFightButtons", () => {
  it("1280x720 ve 390x844 için düğmeler ekran içinde ve çakışmaz", () => {
    for (const [w, h] of [
      [1280, 720],
      [390, 844],
    ] as const) {
      const layout = layoutFightButtons(w, h);
      const circles = [layout.left, layout.right, layout.attack, layout.restart];
      for (const c of circles) {
        expect(c.cx - c.r).toBeGreaterThanOrEqual(4);
        expect(c.cx + c.r).toBeLessThanOrEqual(w - 4);
        expect(c.cy + c.r).toBeLessThanOrEqual(h - 4);
      }
      const minDist = layout.left.r + layout.right.r + 8;
      expect(
        Math.hypot(layout.left.cx - layout.right.cx, layout.left.cy - layout.right.cy),
      ).toBeGreaterThanOrEqual(minDist);
    }
  });
});
