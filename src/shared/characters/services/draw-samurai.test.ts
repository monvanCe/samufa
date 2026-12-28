import { describe, expect, it } from "vitest";
import type { Graphics } from "pixi.js";
import { BOT_SAMURAI, PLAYER_SAMURAI } from "../consts/samurai";
import { drawSamurai } from "./draw-samurai";

function recorder(): { g: Graphics; counts: Map<string, number> } {
  const counts = new Map<string, number>();
  const g: unknown = new Proxy(
    {},
    {
      get: (_target, name: string) => (): unknown => {
        counts.set(name, (counts.get(name) ?? 0) + 1);
        return g;
      },
    },
  );
  return { g: g as Graphics, counts };
}

const TIMING: Characters.SkeletonTiming = {
  hitTime: 0.25,
  clashDuration: 0.3,
  recoverDuration: 0.35,
  whiffRecoverDuration: 0.9,
  hitStunDuration: 0.6,
};

function draw(definition: Characters.Definition): {
  body: Map<string, number>;
  blade: Map<string, number>;
} {
  const body = recorder();
  const blade = recorder();
  drawSamurai({
    graphics: body.g,
    bladeGraphics: blade.g,
    screenX: 400,
    baseY: 300,
    pixelScale: 1.5,
    facing: 1,
    fighter: { x: 3, hp: 100, phase: "idle", phaseTime: 0, whiffed: false },
    moving: false,
    timing: TIMING,
    definition,
  });
  return { body: body.counts, blade: blade.counts };
}

describe("drawSamurai", () => {
  it("gövde ve kılıç katmanlarını temizleyerek çizer", () => {
    for (const definition of [PLAYER_SAMURAI, BOT_SAMURAI]) {
      const { body, blade } = draw(definition);
      expect(body.get("clear")).toBe(1);
      expect(blade.get("clear")).toBe(1);
      expect(blade.get("quadraticCurveTo")).toBe(2);
    }
  });

  it("oyuncu zırhlı (çok sayıda plaka çizgisi), bot desenli kimono (yay) çizer", () => {
    const player = draw(PLAYER_SAMURAI).body;
    const bot = draw(BOT_SAMURAI).body;
    expect(player.get("arc") ?? 0).toBe(0);
    expect(bot.get("arc") ?? 0).toBeGreaterThanOrEqual(9);
    expect(player.get("stroke") ?? 0).toBeGreaterThan(bot.get("stroke") ?? 0);
  });
});
