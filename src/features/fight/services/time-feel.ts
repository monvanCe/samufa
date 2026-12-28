import type { FightSceneEvent } from "./fight-events";

const FREEZE_SECONDS = 0.075;
const DEATH_SLOW_SECONDS = 1;

export interface TimeFeel {
  simDt(realDt: number): number;
  onEvent(event: FightSceneEvent): void;
  reset(): void;
  deathSlowActive(): boolean;
}

export function createTimeFeel(): TimeFeel {
  let freezeLeft = 0;
  let deathSlowLeft = 0;

  return {
    simDt(realDt: number): number {
      let scale = 1;
      if (freezeLeft > 0) {
        scale = Math.min(scale, 0.15);
        freezeLeft = Math.max(0, freezeLeft - realDt);
      }
      if (deathSlowLeft > 0) {
        scale = Math.min(scale, 0.22);
        deathSlowLeft = Math.max(0, deathSlowLeft - realDt);
      }
      return realDt * scale;
    },

    onEvent(event: FightSceneEvent): void {
      if (event.type === "hit") {
        freezeLeft = Math.max(freezeLeft, FREEZE_SECONDS);
      }
      if (event.type === "death") {
        deathSlowLeft = DEATH_SLOW_SECONDS;
      }
    },

    reset(): void {
      freezeLeft = 0;
      deathSlowLeft = 0;
    },

    deathSlowActive(): boolean {
      return deathSlowLeft > 0;
    },
  };
}
