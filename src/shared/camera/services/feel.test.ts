import { describe, expect, it } from "vitest";
import { advanceCameraFeel, createCameraFeel, reactCamera } from "./feel";

describe("camera feel", () => {
  it("çarpışmada yakınlaşma ve yatma artar", () => {
    const feel = createCameraFeel();
    reactCamera(feel, "clash", false);
    expect(feel.zoomPulse).toBeGreaterThan(0.1);
    expect(Math.abs(feel.rotPulse)).toBeGreaterThan(0);
  });

  it("isabet darbesi çarpışmadan hafiftir", () => {
    const clash = createCameraFeel();
    const hit = createCameraFeel();
    reactCamera(clash, "clash", false);
    reactCamera(hit, "hit", false);
    expect(hit.zoomPulse).toBeLessThan(clash.zoomPulse);
  });

  it("prefers-reduced-motion çarpışma yatmasını kapatır", () => {
    const feel = createCameraFeel();
    reactCamera(feel, "clash", true);
    expect(feel.zoomPulse).toBe(0);
    expect(feel.rotPulse).toBe(0);
  });

  it("ölüm yakınlaşması düşük hareket modunda da çalışır", () => {
    const feel = createCameraFeel();
    reactCamera(feel, "death", true);
    expect(feel.deathZoom).toBeGreaterThan(0);
    advanceCameraFeel(feel, 1 / 60);
    expect(feel.deathZoom).toBeLessThan(0.22);
  });
});
