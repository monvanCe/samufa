import { lerp } from "@app-shared/utils";
import { TUNING } from "../consts/tuning";

/** Aralıklarla karar veren basit bot; arada son yürüyüş kararını sürdürür. */
export function createBot(rng: () => number): Fight.Bot {
  let wait = 0;
  let move: Fight.Input["move"] = 0;

  return {
    decide(dt: number, state: Fight.State): Fight.Input {
      wait -= dt;
      if (wait > 0) {
        return { move, attack: false };
      }
      wait = lerp(TUNING.botThinkMin, TUNING.botThinkMax, rng());

      if (state.bot.x - state.player.x > TUNING.reach) {
        move = -1;
        return { move, attack: false };
      }
      const roll = rng();
      const attack = roll < TUNING.botAttackChance;
      const retreat = !attack && roll < TUNING.botAttackChance + TUNING.botRetreatChance;
      move = retreat ? 1 : 0;
      return { move, attack };
    },

    reset(): void {
      wait = 0;
      move = 0;
    },
  };
}
