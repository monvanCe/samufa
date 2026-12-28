import { describe, expect, it } from "vitest";
import { fightMessages } from "./messages";

describe("fightMessages", () => {
  it("en ile İngilizce, aksi halde Türkçe döner", () => {
    expect(fightMessages("en-US").win).toBe("You win");
    expect(fightMessages("tr-TR").win).toBe("Kazandın");
    expect(fightMessages("tr").restart).toBe("Yeniden başlat");
  });
});
