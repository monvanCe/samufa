import { describe, expect, it } from "vitest";
import { clamp, lerp } from "./math";

describe("math", () => {
  it("lerp", () => expect(lerp(0, 10, 0.5)).toBe(5));
  it("clamp", () => expect(clamp(5, 0, 3)).toBe(3));
});
