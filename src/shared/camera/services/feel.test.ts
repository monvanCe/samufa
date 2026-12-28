import { describe, expect, it } from "vitest";
import {
  advanceCameraFeel,
  CLASH_ZOOM,
  createCameraFeel,
  DEATH_ZOOM,
  HIT_ZOOM,
  reactCamera,
  resetCameraFeel,
} from "./feel";

const DEG = Math.PI / 180;

describe("camera feel", () => {
  it("çarpışma yaklaşık %12, isabet yaklaşık %8 yakınlaşır", () => {
    const clash = createCameraFeel();
    const hit = createCameraFeel();
    reactCamera(clash, "clash", false);
    reactCamera(hit, "hit", false);
    expect(clash.zoomPulse).toBeCloseTo(CLASH_ZOOM);
    expect(clash.zoomPulse).toBeGreaterThanOrEqual(0.11);
    expect(clash.zoomPulse).toBeLessThanOrEqual(0.13);
    expect(hit.zoomPulse).toBeGreaterThanOrEqual(0.07);
    expect(hit.zoomPulse).toBeLessThanOrEqual(HIT_ZOOM + 0.01);
    expect(hit.zoomPulse).toBeLessThan(clash.zoomPulse);
  });

  it("yatma 1–3 derece arasındadır ve yön seçilebilir", () => {
    for (const kind of ["clash", "hit"] as const) {
      const feel = createCameraFeel();
      reactCamera(feel, kind, false, -1);
      expect(Math.abs(feel.rotPulse)).toBeGreaterThanOrEqual(1 * DEG);
      expect(Math.abs(feel.rotPulse)).toBeLessThanOrEqual(3 * DEG);
      expect(feel.rotPulse).toBeLessThan(0);
    }
  });

  it("darbe 250–400 ms içinde yumuşakça söner", () => {
    const feel = createCameraFeel();
    reactCamera(feel, "clash", false);
    const peak = feel.zoomPulse;
    let last = peak;
    for (let i = 0; i < 15; i++) {
      advanceCameraFeel(feel, 1 / 60);
      expect(feel.zoomPulse).toBeLessThan(last);
      last = feel.zoomPulse;
    }
    expect(feel.zoomPulse).toBeGreaterThan(peak * 0.05);
    for (let i = 0; i < 9; i++) advanceCameraFeel(feel, 1 / 60);
    expect(feel.zoomPulse).toBeLessThan(peak * 0.06);
  });

  it("prefers-reduced-motion çarpışma yakınlaşmasını ve yatmasını kapatır", () => {
    const feel = createCameraFeel();
    reactCamera(feel, "clash", true);
    expect(feel.zoomPulse).toBe(0);
    expect(feel.rotPulse).toBe(0);
  });

  it("ölüm yaklaşık %30 yakınlaşmaya yumuşakça varır ve ağır çekim boyunca sürer", () => {
    const feel = createCameraFeel();
    reactCamera(feel, "death", true);
    advanceCameraFeel(feel, 1 / 60);
    expect(feel.deathZoom).toBeGreaterThan(0);
    expect(feel.deathZoom).toBeLessThan(0.05);
    for (let i = 0; i < 60; i++) advanceCameraFeel(feel, 1 / 60);
    expect(feel.deathZoom).toBeGreaterThan(DEATH_ZOOM * 0.95);
    expect(DEATH_ZOOM).toBeCloseTo(0.3);
  });

  it("sıfırlama tüm tepkiyi temizler", () => {
    const feel = createCameraFeel();
    reactCamera(feel, "death", false);
    reactCamera(feel, "clash", false);
    resetCameraFeel(feel);
    expect(feel).toEqual(createCameraFeel());
  });

  it("yaklaşma darbesi hafiftir", () => {
    const feel = createCameraFeel();
    reactCamera(feel, "approach", false);
    expect(feel.zoomPulse).toBeGreaterThan(0);
    expect(feel.zoomPulse).toBeLessThan(HIT_ZOOM);
  });
});
