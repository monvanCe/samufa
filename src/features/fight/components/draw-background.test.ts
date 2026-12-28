import { describe, expect, it } from "vitest";
import type { Graphics } from "pixi.js";
import { drawFightBackground } from "./draw-background";

interface Call {
  name: string;
  args: unknown[];
}

function recordingGraphics(): { g: Graphics; calls: Call[] } {
  const calls: Call[] = [];
  const g: unknown = new Proxy(
    {},
    {
      get:
        (_target, name: string) =>
        (...args: unknown[]): unknown => {
          calls.push({ name, args });
          return g;
        },
    },
  );
  return { g: g as Graphics, calls };
}

function skyFills(calls: Call[], horizon: number): number[] {
  const colors: number[] = [];
  for (let i = 0; i < calls.length - 1; i++) {
    const rect = calls[i]!;
    const fill = calls[i + 1]!;
    const bottom = (rect.args[1] as number) + (rect.args[3] as number);
    if (rect.name === "rect" && fill.name === "fill" && bottom <= horizon + 2) {
      colors.push(fill.args[0] as number);
    }
  }
  return colors;
}

describe("drawFightBackground", () => {
  it("tuvali temizleyip çizer", () => {
    const { g, calls } = recordingGraphics();
    drawFightBackground(g, 800, 600, 430);
    expect(calls[0]?.name).toBe("clear");
    expect(calls.some((c) => c.name === "circle")).toBe(true);
  });

  it("gökyüzü neredeyse siyahtan koyu laciverte yumuşak geçer", () => {
    const { g, calls } = recordingGraphics();
    drawFightBackground(g, 1280, 720, 518);
    const colors = skyFills(calls, 518);
    expect(colors.length).toBeGreaterThan(20);
    expect(colors[0]).toBe(0x05060d);
    expect(colors.at(-1)).toBe(0x141a30);
    for (const c of colors) {
      const [r, gr, b] = [(c >> 16) & 0xff, (c >> 8) & 0xff, c & 0xff];
      expect(Math.max(r, gr, b)).toBeLessThan(0x40);
      expect(b).toBeGreaterThanOrEqual(r);
    }
    for (let i = 1; i < colors.length; i++) {
      const a = colors[i - 1]!;
      const b = colors[i]!;
      for (const shift of [16, 8, 0]) {
        expect(Math.abs(((b >> shift) & 0xff) - ((a >> shift) & 0xff))).toBeLessThanOrEqual(2);
      }
    }
  });

  it("ay kraterli: ay diski ve en az üç krater çizer", () => {
    const { g, calls } = recordingGraphics();
    drawFightBackground(g, 1280, 720, 518);
    expect(calls.filter((c) => c.name === "circle").length).toBeGreaterThanOrEqual(5);
  });

  it("boyut değişince yeni ufuk çizgisine göre çizer", () => {
    const a = recordingGraphics();
    const b = recordingGraphics();
    drawFightBackground(a.g, 1280, 720, 518);
    drawFightBackground(b.g, 900, 500, 360);
    const horizonLine = (calls: Call[]): unknown[] | undefined =>
      calls.find((c) => c.name === "moveTo" && c.args[0] === 0 && c.args[1] !== 0)?.args;
    expect(horizonLine(a.calls)?.[1]).toBe(518);
    expect(horizonLine(b.calls)?.[1]).toBe(360);
  });
});
