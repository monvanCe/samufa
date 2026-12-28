import { describe, expect, it } from "vitest";
import { TUNING } from "../consts/tuning";
import { createFight } from "./fight";

const DT = 1 / 60;
const IDLE: Fight.Input = { move: 0, attack: false };

describe("dövüş dengesi", () => {
  it.each([1, 2, 3, 7, 42])("hareketsiz oyuncu ilk 5 saniyede ölmez (tohum %i)", (seed) => {
    const fight = createFight(seed);
    for (let i = 0; i < 300; i++) {
      fight.step(DT, IDLE);
    }
    expect(fight.getState().player.hp).toBeGreaterThan(0);
    expect(fight.getState().status).toBe("fighting");
  });

  it("zamanında saldıran oyuncu en az bir tohumda kazanır", () => {
    let playerWins = 0;
    for (let seed = 1; seed <= 24; seed++) {
      const fight = createFight(seed);
      for (let f = 0; fight.getState().status === "fighting" && f < 5400; f++) {
        const state = fight.getState();
        const dist = state.bot.x - state.player.x;
        const inRange = dist <= TUNING.reach + 0.02;
        const botTelegraph =
          state.bot.phase === "attack" && state.bot.phaseTime < TUNING.hitTime - 0.08;
        const input: Fight.Input = botTelegraph
          ? { move: -1, attack: false }
          : inRange
            ? { move: 0, attack: true }
            : dist > TUNING.reach
              ? { move: 1, attack: false }
              : { move: 0, attack: false };
        fight.step(DT, input);
      }
      if (fight.getState().winner === "player") {
        playerWins++;
      }
    }
    expect(playerWins).toBeGreaterThan(0);
  });

  it("zamanlı saldırı, sabit yerde saldırıya basılı kalmaktan daha hızlı kazanır", () => {
    let mashTime = 0;
    let skilledTime = 0;
    const seeds = [3, 5, 7, 9, 11, 13];
    for (const seed of seeds) {
      const mash = createFight(seed);
      while (mash.getState().status === "fighting") {
        mash.step(DT, { move: 0, attack: true });
      }
      mashTime += mash.getState().time;

      const fight = createFight(seed);
      while (fight.getState().status === "fighting") {
        const state = fight.getState();
        const dist = state.bot.x - state.player.x;
        const inRange = dist <= TUNING.reach + 0.02;
        const botTelegraph =
          state.bot.phase === "attack" && state.bot.phaseTime < TUNING.hitTime - 0.08;
        fight.step(
          DT,
          botTelegraph
            ? { move: -1, attack: false }
            : inRange
              ? { move: 0, attack: true }
              : dist > TUNING.reach
                ? { move: 1, attack: false }
                : { move: 0, attack: false },
        );
      }
      skilledTime += fight.getState().time;
      expect(fight.getState().winner).toBe("player");
    }
    expect(skilledTime).toBeLessThan(mashTime);
  });
});
