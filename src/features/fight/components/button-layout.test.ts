import { describe, expect, it } from "vitest";
import { layoutFightButtons, MIN_BUTTON_RADIUS } from "./button-layout";

const SIZES = [
  [1280, 720],
  [900, 500],
  [390, 844],
  [667, 375],
] as const;

function circles(layout: FightUi.ButtonLayout): FightUi.ButtonCircle[] {
  return [layout.left, layout.right, layout.attack, layout.restart];
}

function overlap(a: FightUi.ButtonCircle, b: FightUi.ButtonCircle): boolean {
  return Math.hypot(a.cx - b.cx, a.cy - b.cy) < a.r + b.r;
}

describe("layoutFightButtons", () => {
  it.each(SIZES)("%ix%i: dört düğme de ekran içinde, çakışmaz, en az 64 px", (w, h) => {
    const layout = layoutFightButtons(w, h);
    for (const c of circles(layout)) {
      expect(c.r * 2).toBeGreaterThanOrEqual(64);
      expect(c.cx - c.r).toBeGreaterThanOrEqual(0);
      expect(c.cx + c.r).toBeLessThanOrEqual(w);
      expect(c.cy - c.r).toBeGreaterThanOrEqual(0);
      expect(c.cy + c.r).toBeLessThanOrEqual(h);
    }
    const all = circles(layout);
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        expect(overlap(all[i]!, all[j]!)).toBe(false);
      }
    }
    expect(MIN_BUTTON_RADIUS * 2).toBeGreaterThanOrEqual(64);
  });

  it.each(SIZES)(
    "%ix%i: sol/sağ sol altta, saldırı sağ altta, yeniden başlat üst ortada",
    (w, h) => {
      const layout = layoutFightButtons(w, h);
      expect(layout.left.cx).toBeLessThan(layout.right.cx);
      expect(layout.right.cx).toBeLessThan(w / 2);
      expect(layout.left.cy).toBeGreaterThan(h / 2);
      expect(layout.attack.cx).toBeGreaterThan(w / 2);
      expect(layout.attack.cy).toBeGreaterThan(h / 2);
      expect(layout.restart.cx).toBe(w / 2);
      expect(layout.restart.cy).toBeLessThan(h / 4);
    },
  );

  it.each(SIZES)("%ix%i: düğmeler dövüşçülerin ayaklarını örtmez", (w, h) => {
    const layout = layoutFightButtons(w, h);
    for (const c of [layout.left, layout.right, layout.attack]) {
      expect(c.cy - c.r).toBeGreaterThan(layout.groundY);
    }
    expect(layout.restart.cy + layout.restart.r).toBeLessThan(layout.groundY);
  });

  it.each(SIZES)("%ix%i: sonuç düğmesi ortada, yazının altında", (w, h) => {
    const layout = layoutFightButtons(w, h);
    const { resultRestart: b, resultTitle: t } = layout;
    expect(b.cx).toBe(w / 2);
    expect(b.cy).toBe(h / 2);
    expect(t.x).toBe(w / 2);
    expect(t.y).toBeLessThan(b.cy - b.height / 2);
    expect(b.cx - b.width / 2).toBeGreaterThanOrEqual(0);
    expect(b.cx + b.width / 2).toBeLessThanOrEqual(w);
    expect(b.height).toBeGreaterThanOrEqual(64);
  });

  it("yeniden boyutlandırınca yerleşim yeni boyuta göre değişir", () => {
    const wide = layoutFightButtons(1280, 720);
    const small = layoutFightButtons(900, 500);
    expect(small.attack.cx).toBeLessThan(wide.attack.cx);
    expect(small.attack.cy).toBeLessThan(wide.attack.cy);
    expect(small.attack.cx + small.attack.r).toBeLessThanOrEqual(900);
    expect(small.attack.cy + small.attack.r).toBeLessThanOrEqual(500);
  });
});
