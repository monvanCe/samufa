import { describe, expect, it } from "vitest";
import type { Graphics } from "pixi.js";
import { PLAYER_SAMURAI } from "../consts/samurai";
import { drawSamurai } from "./draw-samurai";

describe("drawSamurai", () => {
  it("graphics temizleyerek oyuncuyu çizer", () => {
    let wasCleared = false;
    const noop = (): void => undefined;
    const g = {
      clear: () => {
        wasCleared = true;
      },
      ellipse: noop,
      fill: noop,
      moveTo: noop,
      lineTo: noop,
      stroke: noop,
      poly: noop,
      circle: noop,
      rect: noop,
      quadraticCurveTo: noop,
    } as unknown as Graphics;

    drawSamurai({
      graphics: g,
      screenX: 400,
      baseY: 300,
      pixelScale: 1.5,
      facing: 1,
      fighter: { x: 3, hp: 100, phase: "idle", phaseTime: 0 },
      moving: false,
      timing: { hitTime: 0.25, clashDuration: 0.3, recoverDuration: 0.35 },
      definition: PLAYER_SAMURAI,
    });
    expect(wasCleared).toBe(true);
  });
});
