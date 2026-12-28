import { describe, expect, it } from "vitest";
import { createFixedStepper } from "./clock";

describe("createFixedStepper", () => {
  it("stepSeconds ≤ 0 veya sonlu değilse RangeError", () => {
    expect(() => createFixedStepper(0)).toThrow(RangeError);
    expect(() => createFixedStepper(-1)).toThrow(RangeError);
    expect(() => createFixedStepper(Number.NaN)).toThrow(RangeError);
    expect(() => createFixedStepper(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });

  it("tam katlı sürede doğru adım sayısı ve alpha = 0", () => {
    const stepper = createFixedStepper(1 / 60);
    const steps: number[] = [];
    const alpha = stepper.advance(3 / 60, (dt) => steps.push(dt));

    expect(steps).toEqual([1 / 60, 1 / 60, 1 / 60]);
    expect(steps.every((dt) => dt === 1 / 60)).toBe(true);
    expect(alpha).toBeCloseTo(0);
  });

  it("kalan süre birikir ve alpha kalan / stepSeconds", () => {
    const step = 0.1;
    const stepper = createFixedStepper(step);
    const steps: number[] = [];

    const a1 = stepper.advance(0.15, (dt) => steps.push(dt));
    expect(steps).toEqual([step]);
    expect(a1).toBeCloseTo(0.05 / step);

    const a2 = stepper.advance(0.05, (dt) => steps.push(dt));
    expect(steps).toEqual([step, step]);
    expect(a2).toBe(0);
  });

  it("frameSeconds maxFrameSeconds ile kırpılır", () => {
    const stepper = createFixedStepper(1 / 60, 0.25);
    const steps: number[] = [];

    stepper.advance(1, (dt) => steps.push(dt));

    expect(steps.length).toBeLessThanOrEqual(Math.ceil(0.25 / (1 / 60)));
    expect(steps.length).toBe(15);
  });

  it("negatif ve NaN frameSeconds yok sayılır", () => {
    const stepper = createFixedStepper(1 / 60);
    const steps: number[] = [];

    expect(stepper.advance(-5, (dt) => steps.push(dt))).toBe(0);
    expect(stepper.advance(Number.NaN, (dt) => steps.push(dt))).toBe(0);
    expect(steps).toEqual([]);
  });

  it("aynı girdi dizisi aynı adım sayısı (deterministik)", () => {
    const frames = [0.016, 0.017, 0.015, 0.5, 0.02, -1, Number.NaN, 0.008];
    const maxFrame = 0.25;
    const step = 1 / 60;

    function run(): number {
      const stepper = createFixedStepper(step, maxFrame);
      let count = 0;
      for (const f of frames) {
        stepper.advance(f, () => {
          count += 1;
        });
      }
      return count;
    }

    expect(run()).toBe(run());
    expect(run()).toBe(19);
  });
});
