import { describe, expect, it } from "vitest";
import type { Graphics } from "pixi.js";
import { drawFightBackground } from "./draw-background";

function mockGraphics(): Graphics & { cleared: boolean } {
  const g = {
    cleared: false,
    clear() {
      this.cleared = true;
    },
    rect() {
      return this;
    },
    fill() {
      return this;
    },
    circle() {
      return this;
    },
    moveTo() {
      return this;
    },
    lineTo() {
      return this;
    },
    stroke() {
      return this;
    },
  };
  return g as unknown as Graphics & { cleared: boolean };
}

describe("drawFightBackground", () => {
  it("tuvali temizleyip gece zeminini çizer", () => {
    const g = mockGraphics();
    drawFightBackground(g, 800, 600);
    expect(g.cleared).toBe(true);
  });
});
