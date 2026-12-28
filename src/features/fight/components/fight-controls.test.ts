import "pixi.js/events";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Circle, Container, EventBoundary, Graphics, Text } from "pixi.js";
import { createCentralState } from "@app-shared/central-state";
import { fightMessages } from "../localization/messages";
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
  const messages = fightMessages("tr");
  const controls = createFightControls(cs, root, messages);
  const layout = layoutFightButtons(1280, 720);
  controls.syncLayout(layout, messages);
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
  vi.stubGlobal("window", { addEventListener: () => {}, removeEventListener: () => {} });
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

  it("etiketler olay almaz", () => {
    const { root, destroy } = setup();
    const texts: Text[] = [];
    const walk = (node: Container): void => {
      for (const child of node.children as Container[]) {
        if (child instanceof Text) texts.push(child);
        walk(child);
      }
    };
    walk(root);
    expect(texts.length).toBe(4);
    for (const t of texts) expect(t.eventMode).toBe("none");
    destroy();
  });
});
