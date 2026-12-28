import { describe, expect, it } from "vitest";
import { lerpColor } from "./color";

const channels = (c: number): [number, number, number] => [
  (c >> 16) & 0xff,
  (c >> 8) & 0xff,
  c & 0xff,
];

describe("lerpColor", () => {
  it("uçlarda verilen renkleri döndürür", () => {
    expect(lerpColor(0x05060d, 0x141a30, 0)).toBe(0x05060d);
    expect(lerpColor(0x05060d, 0x141a30, 1)).toBe(0x141a30);
  });

  it("kanalları ayrı ayrı geçirir", () => {
    expect(lerpColor(0x000000, 0xffffff, 0.5)).toBe(0x808080);
    expect(lerpColor(0xff0000, 0x0000ff, 0.5)).toBe(0x800080);
    expect(channels(lerpColor(0x05060d, 0x141a30, 0.5))).toEqual([13, 16, 31]);
  });

  it("t aralık dışındaysa uçlara sıkıştırır", () => {
    expect(lerpColor(0x102030, 0x405060, -3)).toBe(0x102030);
    expect(lerpColor(0x102030, 0x405060, 9)).toBe(0x405060);
  });

  it("gece gökyüzü geçişi koyu ve yumuşak kalır (parlak yeşil/mavi şerit yok)", () => {
    const top = 0x05060d;
    const bottom = 0x141a30;
    let prev = channels(top);
    for (let i = 1; i <= 64; i++) {
      const next = channels(lerpColor(top, bottom, i / 64));
      next.forEach((v, k) => {
        expect(v).toBeGreaterThanOrEqual(prev[k]!);
        expect(v - prev[k]!).toBeLessThanOrEqual(2);
        expect(v).toBeLessThanOrEqual(channels(bottom)[k]!);
      });
      prev = next;
    }
  });
});
