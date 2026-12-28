import { describe, expect, it } from "vitest";
import type { Graphics } from "pixi.js";
import { layoutFightButtons } from "./button-layout";
import { drawHealthBars, healthBarMetrics } from "./draw-health-bars";

describe("healthBarMetrics", () => {
  it.each([
    [1280, 720],
    [390, 844],
    [900, 500],
  ] as const)("%ix%i: barlar ekran içinde ve ortadaki düğmeyle çakışmaz", (w, h) => {
    const layout = layoutFightButtons(w, h);
    const m = healthBarMetrics(w, h, layout.restart.r * 2 + 16);
    expect(m.pad + m.barW).toBeLessThanOrEqual(layout.restart.cx - layout.restart.r);
    expect(w - m.pad - m.barW).toBeGreaterThanOrEqual(layout.restart.cx + layout.restart.r);
  });

  it("isim yazısı barın altında ve okunur boyutta", () => {
    const m = healthBarMetrics(390, 844, 84);
    expect(m.labelY).toBeGreaterThanOrEqual(m.top + m.barH);
    expect(m.labelSize).toBeGreaterThanOrEqual(14);
  });
});

describe("drawHealthBars", () => {
  it("can çubuklarını temizleyip iki bar çizer", () => {
    const calls: string[] = [];
    const g = new Proxy(
      {},
      {
        get: (_target, name: string) => (): unknown => {
          calls.push(name);
          return g;
        },
      },
    ) as unknown as Graphics;
    drawHealthBars(g, healthBarMetrics(1280, 720, 80), 1280, 70, 40);
    expect(calls[0]).toBe("clear");
    expect(calls.filter((c) => c === "roundRect").length).toBeGreaterThanOrEqual(4);
  });
});
