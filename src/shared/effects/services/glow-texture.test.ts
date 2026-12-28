import { describe, expect, it } from "vitest";
import { radialGlowPixels } from "./glow-texture";

describe("radialGlowPixels", () => {
  const size = 33;
  const px = radialGlowPixels(size);
  const alphaAt = (x: number, y: number): number => px[(y * size + x) * 4 + 3] ?? -1;

  it("merkez parlak, kenar tamamen saydamdır", () => {
    expect(alphaAt(16, 16)).toBe(255);
    expect(alphaAt(0, 16)).toBe(0);
    expect(alphaAt(0, 0)).toBe(0);
  });

  it("merkezden uzaklaştıkça yumuşakça azalır", () => {
    let last = 256;
    for (let x = 16; x < size; x++) {
      const a = alphaAt(x, 16);
      expect(a).toBeLessThanOrEqual(last);
      last = a;
    }
  });

  it("renk kanalları alfa ile çarpılmıştır (premultiplied)", () => {
    expect(px[(16 * size + 24) * 4]).toBe(alphaAt(24, 16));
  });
});
