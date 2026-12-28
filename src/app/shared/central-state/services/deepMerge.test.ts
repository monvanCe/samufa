import { describe, expect, it } from "vitest";
import { deepMerge } from "./deepMerge";

describe("deepMerge", () => {
  it("düz nesneleri özyinelemeli birleştirir", () => {
    const base = { a: 1, nested: { x: 1, y: 2 }, top: "keep" };
    const patch = { nested: { y: 9, z: 3 }, extra: true };
    expect(deepMerge(base, patch)).toEqual({
      a: 1,
      nested: { x: 1, y: 9, z: 3 },
      top: "keep",
      extra: true,
    });
  });

  it("dizileri ve ilkel değerleri üzerine yazar", () => {
    const base = { list: [1, 2], flag: false, nested: { n: 1 } };
    const patch = { list: [9], flag: true, nested: null };
    expect(deepMerge(base, patch)).toEqual({
      list: [9],
      flag: true,
      nested: null,
    });
  });
});
