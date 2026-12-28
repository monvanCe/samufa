import { lerp } from "@app-shared/utils";
import { TUNING } from "../consts/tuning";

const IDLE: Fight.Input = { move: 0, attack: false };

function isWindingUp(fighter: Fight.Fighter): boolean {
  return fighter.phase === "attack" && fighter.phaseTime < TUNING.hitTime;
}

/**
 * Bot: menzile girince yürümeyi bırakır, aralıklarla saldırır veya geri çekilir.
 * Rakibin saldırı hazırlığını görünce bazen geri çekilir (saldırı boşa gider);
 * rakibin boşa giden saldırısını kısa bir tepki süresinden sonra cezalandırır.
 */
export function createBot(rng: () => number): Fight.Bot {
  let wait = 0;
  let move: Fight.Input["move"] = 0;
  let punishWait = -1;
  let dodgeRolled = false;
  let dodgeDelay = 0;
  let dodgeLeft = 0;

  const think = (): number => lerp(TUNING.botThinkMin, TUNING.botThinkMax, rng());

  function reset(): void {
    wait = 0;
    move = 0;
    punishWait = -1;
    dodgeRolled = false;
    dodgeDelay = 0;
    dodgeLeft = 0;
  }

  /** Rakibin saldırı hazırlığına geri çekilerek karşılık verir; dönüş true ise bu adım hamleyi o belirler. */
  function dodge(dt: number, state: Fight.State, gap: number): boolean {
    if (isWindingUp(state.player) && !dodgeRolled && gap <= TUNING.reach + 0.5) {
      dodgeRolled = true;
      if (rng() < TUNING.botDodgeChance) {
        dodgeDelay = lerp(TUNING.botDodgeReactMin, TUNING.botDodgeReactMax, rng());
        dodgeLeft = TUNING.botDodgeDuration;
      }
    }
    if (dodgeLeft <= 0) {
      return false;
    }
    if (dodgeDelay > 0) {
      dodgeDelay -= dt;
      move = 0;
      return true;
    }
    dodgeLeft -= dt;
    move = 1;
    return true;
  }

  /** Rakip boşa vurduysa tepki sayacını işletir; sayaç bittiyse true. */
  function punishReady(dt: number, state: Fight.State): boolean {
    if (!state.player.whiffed) {
      punishWait = -1;
      return false;
    }
    if (punishWait < 0) {
      punishWait = lerp(TUNING.botReactMin, TUNING.botReactMax, rng());
    }
    punishWait -= dt;
    return punishWait <= 0;
  }

  return {
    decide(dt: number, state: Fight.State): Fight.Input {
      if (!isWindingUp(state.player)) {
        dodgeRolled = false;
      }
      if (state.bot.phase !== "idle" && state.bot.phase !== "move") {
        move = 0;
        dodgeLeft = 0;
        return IDLE;
      }
      const gap = state.bot.x - state.player.x;
      const punish = punishReady(dt, state);

      if (dodge(dt, state, gap)) {
        return { move, attack: false };
      }
      if (gap > TUNING.reach - TUNING.botApproachMargin) {
        move = -1;
        return { move, attack: false };
      }
      if (move === -1) {
        move = 0;
      }
      if (punish) {
        punishWait = -1;
        wait = think();
        move = 0;
        return { move, attack: true };
      }

      wait -= dt;
      if (wait > 0) {
        return { move, attack: false };
      }
      wait = think();

      const roll = rng();
      const attack = roll < TUNING.botAttackChance;
      const retreat = !attack && roll < TUNING.botAttackChance + TUNING.botRetreatChance;
      move = retreat ? 1 : 0;
      return { move, attack };
    },

    reset,
  };
}
