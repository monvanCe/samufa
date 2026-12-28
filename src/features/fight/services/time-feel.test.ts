import { describe, expect, it } from "vitest";
import { createTimeFeel } from "./time-feel";

describe("createTimeFeel", () => {
  it("isabetten sonra kısa donma simülasyonu yavaşlatır", () => {
    const tf = createTimeFeel();
    tf.onEvent({ type: "hit", victim: "bot", worldX: 5 });
    const sim = tf.simDt(1 / 60);
    expect(sim).toBeLessThan(1 / 60);
  });

  it("ölümde yaklaşık bir saniye ağır çekim kalır", () => {
    const tf = createTimeFeel();
    tf.onEvent({ type: "death", victim: "bot" });
    expect(tf.deathSlowActive()).toBe(true);
    for (let i = 0; i < 50; i++) tf.simDt(1 / 60);
    expect(tf.deathSlowActive()).toBe(true);
    for (let i = 0; i < 20; i++) tf.simDt(1 / 60);
    expect(tf.deathSlowActive()).toBe(false);
  });

  it("yeniden başlatınca sıfırlanır", () => {
    const tf = createTimeFeel();
    tf.onEvent({ type: "death", victim: "player" });
    tf.reset();
    expect(tf.deathSlowActive()).toBe(false);
    expect(tf.simDt(1 / 60)).toBeCloseTo(1 / 60);
  });
});
