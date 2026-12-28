import { describe, expect, it } from "vitest";
import { computeFightCamera, initialFightCamera, worldUnitScale } from "./compute";

describe("computeFightCamera", () => {
  it("yakın dövüşçülerde zoom artar", () => {
    const prev = initialFightCamera();
    const far = computeFightCamera({
      viewWidth: 1280,
      viewHeight: 720,
      playerX: 1,
      botX: 9,
      prev,
      dt: 1 / 60,
    });
    const close = computeFightCamera({
      viewWidth: 1280,
      viewHeight: 720,
      playerX: 4.5,
      botX: 5.5,
      prev,
      dt: 1 / 60,
    });
    expect(close.zoom).toBeGreaterThan(far.zoom);
  });

  it("worldUnitScale geniş ekranda büyür", () => {
    expect(worldUnitScale(1280, 1)).toBeGreaterThan(worldUnitScale(390, 1));
  });
});
