import { describe, expect, it } from "vitest";
import { advance, createInitialState } from "./rules";
import { detectFightEvents } from "./fight-events";
import { TUNING } from "../consts/tuning";

const DT = 1 / 60;

describe("detectFightEvents", () => {
  it("çarpışma fazına girince clash üretir", () => {
    let state = createInitialState();
    state.player.x = 4.5;
    state.bot.x = 5.5;
    state.player.phase = "attack";
    state.player.phaseTime = TUNING.hitTime - DT;
    state.bot.phase = "attack";
    state.bot.phaseTime = TUNING.hitTime - DT / 2;
    const before = structuredClone(state);
    state = advance(
      state,
      { player: { move: 0, attack: false }, bot: { move: 0, attack: false } },
      DT,
    );
    const events = detectFightEvents(before, state);
    expect(events.some((e) => e.type === "clash")).toBe(true);
  });

  it("can azalınca isabet üretir", () => {
    let state = createInitialState();
    state.player.x = 4.2;
    state.bot.x = 5.8;
    state.player.phase = "attack";
    state.player.phaseTime = TUNING.hitTime - DT;
    const before = structuredClone(state);
    state = advance(
      state,
      { player: { move: 0, attack: false }, bot: { move: 0, attack: false } },
      DT,
    );
    const hit = detectFightEvents(before, state).find((e) => e.type === "hit");
    expect(hit?.type).toBe("hit");
    if (hit?.type === "hit") expect(hit.victim).toBe("bot");
  });

  it("ölünce death üretir", () => {
    let state = createInitialState();
    state.bot.hp = TUNING.damage;
    state.player.x = 4.2;
    state.bot.x = 5.5;
    state.player.phase = "attack";
    state.player.phaseTime = TUNING.hitTime - DT;
    const before = structuredClone(state);
    state = advance(
      state,
      { player: { move: 0, attack: false }, bot: { move: 0, attack: false } },
      DT,
    );
    expect(detectFightEvents(before, state).some((e) => e.type === "death")).toBe(true);
  });
});
