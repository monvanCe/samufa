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
      const whiff =
        state.player.phase === "attack" && state.player.phaseTime > TUNING.hitTime + 0.04;
      const attackBias = state.player.phase === "recover" || whiff ? 0.38 : 0;
      const attackThreshold = TUNING.botAttackChance + attackBias;
      const attack = roll < attackThreshold;
      const retreat = !attack && roll < attackThreshold + TUNING.botRetreatChance;
      move = retreat ? 1 : 0;
      return { move, attack };
    },

    reset(): void {
      wait = 0;
      move = 0;
    },
  };
}
