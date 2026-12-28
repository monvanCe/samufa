import { describe, expect, it } from "vitest";
import type { Graphics } from "pixi.js";
import { drawHealthBars } from "./draw-health-bars";

describe("drawHealthBars", () => {
  it("can çubuklarını temizler", () => {
    let wasCleared = false;
    const noop = (): void => undefined;
    const g = {
      clear: () => {
        wasCleared = true;
      },
      roundRect: noop,
      fill: noop,
      stroke: noop,
    } as unknown as Graphics;

    drawHealthBars(g, 1280, 70, 40);
    expect(wasCleared).toBe(true);
  });
});
