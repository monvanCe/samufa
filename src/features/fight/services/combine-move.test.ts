import { describe, expect, it } from "vitest";
import { combineMove } from "./combine-move";

describe("combineMove", () => {
  it("tek kaynak yön verir", () => {
    expect(combineMove(-1, 0)).toBe(-1);
    expect(combineMove(0, 1)).toBe(1);
  });

  it("zıt yönler nötr", () => {
    expect(combineMove(-1, 1)).toBe(0);
    expect(combineMove(1, -1)).toBe(0);
  });

  it("bir kaynak bırakınca diğeri kalır", () => {
    expect(combineMove(-1, 0)).toBe(-1);
    expect(combineMove(0, -1)).toBe(-1);
  });
});
