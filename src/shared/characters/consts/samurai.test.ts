import { describe, expect, it } from "vitest";
import { BOT_SAMURAI, PLAYER_SAMURAI } from "./samurai";

describe("samurai definitions", () => {
  it("oyuncu kırmızı, bot mavi", () => {
    expect(PLAYER_SAMURAI.kind).toBe("player");
    expect(BOT_SAMURAI.kind).toBe("bot");
    expect(PLAYER_SAMURAI.palette.robe).toBe(0x6e1f33);
    expect(BOT_SAMURAI.palette.robe).toBe(0x28407a);
  });
});
