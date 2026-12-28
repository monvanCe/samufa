import { describe, expect, it, vi } from "vitest";
import { createCentralState } from "@app-shared/central-state";
import { mountFight } from "./mount";

const DT = 1 / 60;

describe("mountFight", () => {
  it("saldırı ve reload tek kullanımlık; reload can ve süreyi sıfırlar", () => {
    const cs = createCentralState();
    const mount = mountFight(cs, 7);

    for (let i = 0; i < 120; i++) {
      mount.onFrame(DT);
    }
    expect(cs.getState().fight?.time).toBeGreaterThan(0);

    cs.setState({ fight: { input: { attack: true } } });
    mount.onFrame(DT);
    expect(cs.getState().fight?.input.attack).toBe(false);

    const beforeReload = cs.getState().fight;
    expect(beforeReload?.time).toBeGreaterThan(0);

    cs.setState({ fight: { reload: true } });
    mount.onFrame(DT);
    const afterMidReload = cs.getState().fight;
    expect(afterMidReload?.reload).toBe(false);
    expect(afterMidReload?.playerHp).toBe(100);
    expect(afterMidReload?.botHp).toBe(100);
    expect(afterMidReload?.time).toBe(0);
    expect(afterMidReload?.status).toBe("fighting");

    for (let i = 0; i < 4000; i++) mount.onFrame(DT);
    expect(cs.getState().fight?.status).toBe("over");

    cs.setState({ fight: { reload: true } });
    mount.onFrame(DT);
    const afterOverReload = cs.getState().fight;
    expect(afterOverReload).toMatchObject({
      status: "fighting",
      winner: null,
      time: 0,
      playerHp: 100,
      botHp: 100,
      reload: false,
    });

    mount.destroy();
    expect(cs.getState().fight).toBeUndefined();
  });

  it("özet değişmediyse abone bildirimi gitmez", () => {
    const cs = createCentralState();
    const mount = mountFight(cs, 3);
    const listener = vi.fn();
    const unsub = cs.subscribe(listener);
    const callsAfterMount = listener.mock.calls.length;

    for (let i = 0; i < 30; i++) {
      mount.onFrame(DT);
    }
    expect(listener.mock.calls.length).toBe(callsAfterMount);

    for (let i = 0; i < 30; i++) {
      mount.onFrame(DT);
    }
    expect(listener.mock.calls.length).toBeGreaterThan(callsAfterMount);

    unsub();
    mount.destroy();
  });

  it("kısmi setState fight.reload diğer alanları silmez", () => {
    const cs = createCentralState();
    cs.setState({
      fight: {
        status: "fighting",
        winner: null,
        time: 5,
        playerHp: 80,
        botHp: 90,
        input: { moveKeyboard: 1, movePointer: 0, attack: false },
        reload: false,
      },
    });

    cs.setState({ fight: { reload: true } });
    expect(cs.getState().fight).toEqual({
      status: "fighting",
      winner: null,
      time: 5,
      playerHp: 80,
      botHp: 90,
      input: { moveKeyboard: 1, movePointer: 0, attack: false },
      reload: true,
    });
  });
});
