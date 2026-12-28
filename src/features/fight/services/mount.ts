import { createFixedStepper } from "@app-shared/utils";
import { combineMove } from "./combine-move";
import { createFight } from "./fight";
import { createInitialState } from "./rules";

const STEP = 1 / 60;

type FightSummary = Pick<
  CentralState.FightSlice,
  "status" | "winner" | "time" | "playerHp" | "botHp"
>;

function summaryFromFight(state: Fight.State): FightSummary {
  return {
    status: state.status,
    winner: state.winner,
    time: Math.floor(state.time),
    playerHp: state.player.hp,
    botHp: state.bot.hp,
  };
}

function summariesEqual(a: FightSummary, b: FightSummary): boolean {
  return (
    a.status === b.status &&
    a.winner === b.winner &&
    a.time === b.time &&
    a.playerHp === b.playerHp &&
    a.botHp === b.botHp
  );
}

function createDefaultSlice(): CentralState.FightSlice {
  const initial = createInitialState();
  const summary = summaryFromFight(initial);
  return {
    ...summary,
    input: { moveKeyboard: 0, movePointer: 0, attack: false },
    reload: false,
  };
}

export function mountFight(centralState: CentralState.API, seed: number): Fight.Mount {
  const fight = createFight(seed);
  const stepper = createFixedStepper(STEP);
  let lastSummary: FightSummary = summaryFromFight(fight.getState());

  centralState.setState({ fight: createDefaultSlice() });

  function runStep(dt: number): void {
    const slice = centralState.getState().fight;
    if (!slice) {
      return;
    }

    if (slice.reload) {
      slice.reload = false;
      fight.reload();
      lastSummary = summaryFromFight(fight.getState());
      centralState.setState({
        fight: { ...lastSummary, input: { ...slice.input }, reload: false },
      });
      return;
    }

    const input: Fight.Input = {
      move: combineMove(slice.input.moveKeyboard, slice.input.movePointer),
      attack: slice.input.attack,
    };
    if (slice.input.attack) {
      slice.input.attack = false;
    }

    fight.step(dt, input);

    const nextSummary = summaryFromFight(fight.getState());
    if (summariesEqual(lastSummary, nextSummary)) {
      return;
    }
    lastSummary = nextSummary;
    centralState.setState({
      fight: {
        ...nextSummary,
        input: {
          moveKeyboard: slice.input.moveKeyboard,
          movePointer: slice.input.movePointer,
          attack: slice.input.attack,
        },
        reload: slice.reload,
      },
    });
  }

  return {
    onFrame(frameSeconds: number): void {
      stepper.advance(frameSeconds, runStep);
    },

    destroy(): void {
      centralState.setState({ fight: undefined });
    },

    getState(): Fight.State {
      return fight.getState();
    },
  };
}
