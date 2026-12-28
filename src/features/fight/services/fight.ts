import { createRng } from "@app-shared/utils";
import { createBot } from "./bot";
import { advance, cloneState, createInitialState } from "./rules";

export function createFight(seed: number): Fight.API {
  const bot = createBot(createRng(seed));
  let state = createInitialState();

  return {
    step(dt: number, input: Fight.Input): void {
      if (state.status === "over") {
        return;
      }
      state = advance(state, { player: input, bot: bot.decide(dt, state) }, dt);
    },

    getState(): Fight.State {
      return cloneState(state);
    },

    /** Rastgelelik dizisi kaldığı yerden sürer; bot her raundda aynı oynamaz. */
    reload(): void {
      state = createInitialState();
      bot.reset();
    },
  };
}
