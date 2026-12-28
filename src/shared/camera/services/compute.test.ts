import { describe, expect, it } from "vitest";
import { computeFightCamera, fitFightZoom, initialFightCamera, worldUnitScale } from "./compute";

const PX_PER_UNIT = 100;

function settle(
  viewWidth: number,
  viewHeight: number,
  playerX: number,
  botX: number,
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
      feel: { zoomPulse: 0, rotPulse: 0, deathZoom: 0 },
      reducedMotion: false,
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
});
