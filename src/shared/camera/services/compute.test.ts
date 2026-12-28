import { describe, expect, it } from "vitest";
import { createCameraFeel, reactCamera } from "./feel";
import { computeFightCamera, fitFightZoom, initialFightCamera, worldUnitScale } from "./compute";

const PX_PER_UNIT = 100;

function settle(
  viewWidth: number,
  viewHeight: number,
  playerX: number,
  botX: number,
  feel: Camera.Feel = createCameraFeel(),
  reducedMotion = false,
): Camera.State {
  let camera = initialFightCamera();
  for (let i = 0; i < 240; i++) {
    camera = computeFightCamera({
      viewWidth,
      viewHeight,
      playerX,
      botX,
      playerPhase: "idle",
      botPhase: "idle",
      pxPerUnit: PX_PER_UNIT,
      prev: camera,
      dt: 1 / 60,
      feel,
      reducedMotion,
    });
  }
  return camera;
}

describe("computeFightCamera", () => {
  it("yakın dövüşçülerde zoom artar", () => {
    expect(settle(1280, 720, 4.5, 5.5).zoom).toBeGreaterThan(settle(1280, 720, 1, 9).zoom);
  });

  it("dar telefon ekranı geniş ekrandan küçük ölçek verir ama dövüşçüler kadrajda kalır", () => {
    const phone = fitFightZoom(390, 844, 2, PX_PER_UNIT);
    const desktop = fitFightZoom(1280, 720, 2, PX_PER_UNIT);
    expect(phone).toBeLessThan(desktop);
    expect(phone).toBeGreaterThan(0.9);
    expect((2 + 2.2) * PX_PER_UNIT * phone).toBeLessThanOrEqual(390 + 1e-6);
  });

  it("uzak dövüşçüler de genişliğe sığar", () => {
    for (const [w, h] of [
      [390, 844],
      [900, 500],
      [1280, 720],
    ] as const) {
      const zoom = fitFightZoom(w, h, 10, PX_PER_UNIT);
      expect((10 + 2.2) * PX_PER_UNIT * zoom).toBeLessThanOrEqual(w + 1e-6);
    }
  });

  it("worldUnitScale zoom ile büyür", () => {
    expect(worldUnitScale(2, PX_PER_UNIT)).toBe(200);
  });

  it("kamera ortası dövüşçülerin ortasına yaklaşır", () => {
    expect(settle(1280, 720, 2, 4).centerX).toBeCloseTo(3, 1);
  });

  it("darbe yakınlaşması yumuşatma beklemeden ilk karede görünür", () => {
    const feel = createCameraFeel();
    feel.zoomPulse = 0.12;
    const calm = settle(1280, 720, 4.5, 5.5);
    const hit = computeFightCamera({
      viewWidth: 1280,
      viewHeight: 720,
      playerX: 4.5,
      botX: 5.5,
      playerPhase: "idle",
      botPhase: "idle",
      pxPerUnit: PX_PER_UNIT,
      prev: calm,
      dt: 1 / 60,
      feel,
      reducedMotion: false,
    });
    expect(hit.zoom / calm.zoom).toBeGreaterThan(1.1);
    expect(hit.baseZoom).toBeCloseTo(calm.baseZoom, 2);
  });

  it("darbe yatması doğrudan uygulanır ve 3 dereceyi aşmaz", () => {
    const feel = createCameraFeel();
    reactCamera(feel, "clash", false, 1);
    const cam = settle(1280, 720, 3, 7, feel);
    expect(Math.abs(cam.rotation - cam.baseRotation)).toBeGreaterThan(0.02);
    expect(Math.abs(cam.rotation - cam.baseRotation)).toBeLessThanOrEqual((3 * Math.PI) / 180);
  });

  it("ölümde yaklaşık %30 yakınlaşır", () => {
    const feel = createCameraFeel();
    feel.deathZoom = 0.3;
    const calm = settle(1280, 720, 3, 7);
    const dead = settle(1280, 720, 3, 7, feel);
    expect(dead.zoom / calm.zoom).toBeGreaterThan(1.25);
    expect(dead.zoom / calm.zoom).toBeLessThan(1.32);
  });

  it("hareket azaltılmışsa darbe yakınlaşması ve yatması kapanır, ölüm kalır", () => {
    const feel = createCameraFeel();
    feel.zoomPulse = 0.12;
    feel.rotPulse = 0.04;
    feel.deathZoom = 0.3;
    const calm = settle(1280, 720, 3, 7, createCameraFeel(), true);
    const cam = settle(1280, 720, 3, 7, feel, true);
    expect(cam.rotation).toBe(0);
    expect(cam.zoom / calm.zoom).toBeGreaterThan(1.25);
  });

  it("yakınlaşma dövüşçüleri kadrajdan çıkarmaz", () => {
    const feel = createCameraFeel();
    feel.zoomPulse = 0.12;
    feel.deathZoom = 0.3;
    for (const [w, h, gap] of [
      [390, 844, 2],
      [390, 844, 5],
      [900, 500, 4],
      [1280, 720, 8],
    ] as const) {
      const cam = settle(w, h, 5 - gap / 2, 5 + gap / 2, feel);
      expect((gap + 1.4) * PX_PER_UNIT * cam.zoom).toBeLessThanOrEqual(w + 1e-6);
      expect(cam.zoom * 230).toBeLessThanOrEqual(h * 0.72 + 1e-6);
    }
  });
});
