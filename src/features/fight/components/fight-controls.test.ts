import "pixi.js/events";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Circle, Container, EventBoundary, Graphics, Point } from "pixi.js";
import { createCentralState } from "@app-shared/central-state";
import { layoutFightButtons } from "./button-layout";
import { createFightControls } from "./fight-controls";

type Fight = CentralState.FightSlice;

function setup(): {
  cs: CentralState.API;
  root: Container;
  buttons: Record<"left" | "right" | "attack" | "restart", Graphics>;
  layout: FightUi.ButtonLayout;
  destroy(): void;
} {
  const cs = createCentralState();
  cs.setState({
    fight: {
      status: "fighting",
      winner: null,
      time: 0,
      playerHp: 100,
      botHp: 100,
      input: { moveKeyboard: 0, movePointer: 0, attack: false },
      reload: false,
    },
  });
  const root = new Container();
  const controls = createFightControls(cs, root);
  const layout = layoutFightButtons(1280, 720);
  controls.syncLayout(layout);
  const graphics = controls.container.children.filter((c): c is Graphics => c instanceof Graphics);
  const [left, right, attack, restart] = graphics as [Graphics, Graphics, Graphics, Graphics];
  return {
    cs,
    root,
    buttons: { left, right, attack, restart },
    layout,
    destroy: () => controls.destroy(),
  };
}

const press = (g: Graphics, type: string): boolean => g.emit(type, { stopPropagation: () => {} });
const fight = (cs: CentralState.API): Fight => cs.getState().fight as Fight;

beforeEach(() => {
  const handlers = new Map<string, () => void>();
  vi.stubGlobal("window", {
    addEventListener: (name: string, fn: () => void) => handlers.set(name, fn),
    removeEventListener: (name: string) => handlers.delete(name),
    dispatchEvent: (event: Event) => {
      handlers.get(event.type)?.();
      return true;
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("createFightControls", () => {
  it("basılı tutunca yürür, bırakınca ve dışarıda bırakınca durur", () => {
    const { cs, buttons, destroy } = setup();
    press(buttons.right, "pointerdown");
    expect(fight(cs).input.movePointer).toBe(1);
    press(buttons.right, "pointerup");
    expect(fight(cs).input.movePointer).toBe(0);

    press(buttons.left, "pointerdown");
    expect(fight(cs).input.movePointer).toBe(-1);
    press(buttons.left, "pointerupoutside");
    expect(fight(cs).input.movePointer).toBe(0);

    press(buttons.right, "pointerdown");
    press(buttons.right, "pointercancel");
    expect(fight(cs).input.movePointer).toBe(0);
    destroy();
  });

  it("sol ve sağ birlikte basılıysa durur; biri bırakılınca öbürü yürütür", () => {
    const { cs, buttons, destroy } = setup();
    press(buttons.left, "pointerdown");
    press(buttons.right, "pointerdown");
    expect(fight(cs).input.movePointer).toBe(0);
    press(buttons.left, "pointerup");
    expect(fight(cs).input.movePointer).toBe(1);
    press(buttons.right, "pointerup");
    destroy();
  });

  it("yürürken saldırı düğmesi saldırı tetikler ve yürüyüşü bozmaz", () => {
    const { cs, buttons, destroy } = setup();
    press(buttons.right, "pointerdown");
    press(buttons.attack, "pointerdown");
    expect(fight(cs).input.attack).toBe(true);
    expect(fight(cs).input.movePointer).toBe(1);
    destroy();
  });

  it("yeniden başlat düğmesi reload ister", () => {
    const { cs, buttons, destroy } = setup();
    press(buttons.restart, "pointerdown");
    expect(fight(cs).reload).toBe(true);
    destroy();
  });

  it("her düğmenin dokunma alanı yerleşimdeki daireyle aynı", () => {
    const { buttons, layout, destroy } = setup();
    for (const id of ["left", "right", "attack", "restart"] as const) {
      const area = buttons[id].hitArea as Circle;
      expect(area).toBeInstanceOf(Circle);
      expect([area.x, area.y, area.radius]).toEqual([layout[id].cx, layout[id].cy, layout[id].r]);
    }
    destroy();
  });

  it("düğmelerin merkezine isabet gerçek düğmeye gider; etiketler dokunuşu yutmaz", () => {
    const { root, buttons, layout, destroy } = setup();
    const boundary = new EventBoundary(root);
    for (const id of ["left", "right", "attack", "restart"] as const) {
      expect(boundary.hitTest(layout[id].cx, layout[id].cy), id).toBe(buttons[id]);
    }
    expect(boundary.hitTest(layout.left.cx, layout.left.cy - layout.left.r - 5)).not.toBe(
      buttons.left,
    );
    destroy();
  });

  it("yeniden boyutlandırınca düğme çizimi eski konumda kalmaz", () => {
    const cs = createCentralState();
    cs.setState({
      fight: {
        status: "fighting",
        winner: null,
        time: 0,
        playerHp: 100,
        botHp: 100,
        input: { moveKeyboard: 0, movePointer: 0, attack: false },
        reload: false,
      },
    });
    const root = new Container();
    const controls = createFightControls(cs, root);
    const large = layoutFightButtons(1280, 720);
    const small = layoutFightButtons(900, 500);
    controls.syncLayout(large);
    controls.syncLayout(small);

    const graphics = controls.container.children.filter(
      (c): c is Graphics => c instanceof Graphics,
    );
    expect(graphics).toHaveLength(4);
    expect(graphics.every((g) => g instanceof Graphics)).toBe(true);
    const restartG = graphics[3]!;
    const byId = {
      left: graphics[0]!,
      right: graphics[1]!,
      attack: graphics[2]!,
      restart: restartG,
    };
    expect(restartG.containsPoint(new Point(large.restart.cx, large.restart.cy))).toBe(false);
    expect(restartG.containsPoint(new Point(small.restart.cx, small.restart.cy))).toBe(true);
    for (const id of ["left", "right", "attack", "restart"] as const) {
      const c = small[id];
      expect(byId[id].containsPoint(new Point(c.cx, c.cy)), id).toBe(true);
      expect(byId[id].containsPoint(new Point(large[id].cx, large[id].cy)), `${id} stale`).toBe(
        false,
      );
    }
    controls.destroy();
  });

  it("sistem touchcancel sonrası movePointer sıfır", () => {
    const { cs, buttons, destroy } = setup();
    press(buttons.left, "pointerdown");
    expect(fight(cs).input.movePointer).toBe(-1);
    window.dispatchEvent(new Event("touchcancel"));
    expect(fight(cs).input.movePointer).toBe(0);
    destroy();
  });
});
