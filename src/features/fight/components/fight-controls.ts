import { Circle, Container, Graphics, type FederatedPointerEvent } from "pixi.js";
import { drawArrowButton, drawRestartButton, drawSwordButton } from "./draw-button-icons";

type MovePointer = CentralState.FightSlice["input"]["movePointer"];
type ButtonId = "left" | "right" | "attack" | "restart";

const BUTTON_IDS: readonly ButtonId[] = ["left", "right", "attack", "restart"];

function pointerDirection(left: boolean, right: boolean): MovePointer {
  if (left === right) {
    return 0;
  }
  return left ? -1 : 1;
}

/**
 * Ekran düğmeleri (çizilmiş simgeler). Etiket yok; dokunma iptalinde yürüme sıfırlanır.
 */
export function createFightControls(
  centralState: CentralState.API,
  root: Container,
): FightUi.Controls {
  const held = { left: false, right: false, attack: false };
  const container = new Container();
  container.eventMode = "passive";
  root.addChild(container);

  const buttons = {} as Record<ButtonId, Graphics>;
  for (const id of BUTTON_IDS) {
    const g = new Graphics();
    g.eventMode = "static";
    g.cursor = "pointer";
    buttons[id] = g;
    container.addChild(g);
  }

  let layout: FightUi.ButtonLayout | null = null;

  const publishMove = (): void => {
    centralState.setState({
      fight: { input: { movePointer: pointerDirection(held.left, held.right) } },
    });
  };

  const clearPointerHolds = (): void => {
    held.left = false;
    held.right = false;
    centralState.setState({ fight: { input: { movePointer: 0 } } });
    paint();
  };

  const paint = (): void => {
    if (!layout) {
      return;
    }
    drawArrowButton(buttons.left, layout.left, -1, held.left);
    drawArrowButton(buttons.right, layout.right, 1, held.right);
    drawSwordButton(buttons.attack, layout.attack, held.attack);
    drawRestartButton(buttons.restart, layout.restart, false);
  };

  const bindHold = (id: "left" | "right"): void => {
    const g = buttons[id];
    const release = (): void => {
      if (!held[id]) {
        return;
      }
      held[id] = false;
      publishMove();
      paint();
    };
    g.on("pointerdown", (e: FederatedPointerEvent) => {
      e.stopPropagation();
      held[id] = true;
      publishMove();
      paint();
    });
    g.on("pointerup", release);
    g.on("pointerupoutside", release);
    g.on("pointercancel", release);
  };

  bindHold("left");
  bindHold("right");
  buttons.attack.on("pointerdown", (e: FederatedPointerEvent) => {
    e.stopPropagation();
    held.attack = true;
    paint();
    centralState.setState({ fight: { input: { attack: true } } });
  });
  buttons.attack.on("pointerup", () => {
    held.attack = false;
    paint();
  });
  buttons.attack.on("pointerupoutside", () => {
    held.attack = false;
    paint();
  });
  buttons.attack.on("pointercancel", () => {
    held.attack = false;
    paint();
  });
  buttons.restart.on("pointerdown", (e: FederatedPointerEvent) => {
    e.stopPropagation();
    centralState.setState({ fight: { reload: true } });
  });

  const onBlur = (): void => {
    held.attack = false;
    clearPointerHolds();
  };
  const onSystemCancel = (): void => {
    clearPointerHolds();
  };
  window.addEventListener("blur", onBlur);
  window.addEventListener("pointercancel", onSystemCancel);
  window.addEventListener("touchcancel", onSystemCancel);

  return {
    container,
    syncLayout(next) {
      layout = next;
      for (const id of BUTTON_IDS) {
        const c = next[id];
        buttons[id].hitArea = new Circle(c.cx, c.cy, c.r);
      }
      paint();
    },
    destroy() {
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("pointercancel", onSystemCancel);
      window.removeEventListener("touchcancel", onSystemCancel);
      container.destroy({ children: true });
    },
  };
}
