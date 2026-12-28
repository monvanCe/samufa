import { describe, expect, it } from "vitest";
import { createFight } from "./fight";
import { createInitialState } from "./rules";

const DT = 1 / 60;
const NONE: Fight.Input = { move: 0, attack: false };

function play(fight: Fight.API, steps: number): Fight.State[] {
  const states: Fight.State[] = [];
  for (let i = 0; i < steps; i++) {
    fight.step(DT, { move: i % 90 < 30 ? 1 : 0, attack: i % 50 === 0 });
    states.push(fight.getState());
  }
  return states;
}

describe("createFight", () => {
  it("aynı tohum ve girdi birebir aynı dövüşü üretir, farklı tohum üretmez", () => {
    const first = play(createFight(7), 600);
    expect(play(createFight(7), 600)).toEqual(first);
    expect(play(createFight(8), 600)).not.toEqual(first);
  });

  it.each([1, 2, 3, 42, 999])("girdisiz oyuncuyu bot 60 sn içinde yener (tohum %i)", (seed) => {
    const fight = createFight(seed);
    for (let i = 0; i < 3600; i++) fight.step(DT, NONE);
    const end = fight.getState();
    expect(end).toMatchObject({ status: "over", winner: "bot" });
    fight.step(DT, NONE);
    expect(fight.getState()).toEqual(end);

    fight.reload();
    expect(fight.getState()).toEqual(createInitialState());
    fight.step(DT, NONE);
    expect(fight.getState().time).toBeCloseTo(DT);
  });

  it("reload dövüş sürerken de başlangıca döner", () => {
    const fight = createFight(1);
    play(fight, 60);
    fight.reload();
    expect(fight.getState()).toEqual(createInitialState());
  });

  it("getState kopya döner", () => {
    const fight = createFight(1);
    fight.getState().player.hp = 0;
    expect(fight.getState()).toEqual(createInitialState());
  });
});
