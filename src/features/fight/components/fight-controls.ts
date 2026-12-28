import { Circle, Container, Graphics, Text, type FederatedPointerEvent } from "pixi.js";
import type { FightButtonLayout } from "./button-layout";
import type { FightMessages } from "../localization/messages";

type MovePointer = CentralState.FightSlice["input"]["movePointer"];

interface ControlState {
  left: boolean;
  right: boolean;
}

function publishPointer(centralState: CentralState.API, state: ControlState): void {
  let movePointer: MovePointer = 0;
  if (state.left && state.right) {
    movePointer = 0;
  } else if (state.left) {
    movePointer = -1;
  } else if (state.right) {
    movePointer = 1;
  }
  centralState.setState({ fight: { input: { movePointer } } });
}

function drawCircleButton(
  g: Graphics,
  cx: number,
  cy: number,
  r: number,
  _label: string,
  active: boolean,
): void {
  g.clear();
  g.circle(cx, cy, r);
  g.fill({ color: active ? 0x3a4f7a : 0x1a2138, alpha: 0.92 });
  g.stroke({ width: 2, color: 0xffffff, alpha: active ? 0.35 : 0.18 });
}

export interface FightControls {
  container: Container;
  syncLayout(layout: FightButtonLayout, messages: FightMessages): void;
  destroy(): void;
}

export function createFightControls(
  centralState: CentralState.API,
  root: Container,
  messages: FightMessages,
): FightControls {
  const held: ControlState = { left: false, right: false };
  const container = new Container();
  container.eventMode = "static";
  root.addChild(container);

  const leftG = new Graphics();
  const rightG = new Graphics();
  const attackG = new Graphics();
  const restartG = new Graphics();
  for (const g of [leftG, rightG, attackG, restartG]) {
    g.eventMode = "static";
    container.addChild(g);
  }

  const labels = {
    left: new Text({ text: messages.left, style: { fill: 0xffffff, fontSize: 13 } }),
    right: new Text({ text: messages.right, style: { fill: 0xffffff, fontSize: 13 } }),
    attack: new Text({ text: messages.attack, style: { fill: 0xffffff, fontSize: 13 } }),
    restart: new Text({ text: messages.restart, style: { fill: 0xffffff, fontSize: 11 } }),
  };
  for (const t of Object.values(labels)) {
    t.anchor.set(0.5);
    container.addChild(t);
  }

  let layout: FightButtonLayout | null = null;

  const bindHold = (g: Graphics, key: keyof ControlState, onTap?: () => void): void => {
    const stop = (): void => {
      if (key === "left" || key === "right") {
        held[key] = false;
        publishPointer(centralState, held);
      }
      if (layout) {
        paint(layout);
      }
    };
    g.on("pointerdown", (e: FederatedPointerEvent) => {
      e.stopPropagation();
      if (key === "left" || key === "right") {
        held[key] = true;
        publishPointer(centralState, held);
      }
      onTap?.();
      if (layout) {
        paint(layout);
      }
    });
    g.on("pointerup", stop);
    g.on("pointerupoutside", stop);
    g.on("pointercancel", stop);
  };

  bindHold(leftG, "left");
  bindHold(rightG, "right");
  attackG.on("pointerdown", (e: FederatedPointerEvent) => {
    e.stopPropagation();
    centralState.setState({ fight: { input: { attack: true } } });
  });
  restartG.on("pointerdown", (e: FederatedPointerEvent) => {
    e.stopPropagation();
    centralState.setState({ fight: { reload: true } });
  });

  const onBlur = (): void => {
    held.left = false;
    held.right = false;
    publishPointer(centralState, held);
    if (layout) {
      paint(layout);
    }
  };
  window.addEventListener("blur", onBlur);

  function paint(next: FightButtonLayout): void {
    drawCircleButton(leftG, next.left.cx, next.left.cy, next.left.r, messages.left, held.left);
    drawCircleButton(
      rightG,
      next.right.cx,
      next.right.cy,
      next.right.r,
      messages.right,
      held.right,
    );
    drawCircleButton(
      attackG,
      next.attack.cx,
      next.attack.cy,
      next.attack.r,
      messages.attack,
      false,
    );
    drawCircleButton(
      restartG,
      next.restart.cx,
      next.restart.cy,
      next.restart.r,
      messages.restart,
      false,
    );

    leftG.hitArea = new Circle(next.left.cx, next.left.cy, next.left.r);
    rightG.hitArea = new Circle(next.right.cx, next.right.cy, next.right.r);
    attackG.hitArea = new Circle(next.attack.cx, next.attack.cy, next.attack.r);
    restartG.hitArea = new Circle(next.restart.cx, next.restart.cy, next.restart.r);

    labels.left.position.set(next.left.cx, next.left.cy);
    labels.right.position.set(next.right.cx, next.right.cy);
    labels.attack.position.set(next.attack.cx, next.attack.cy);
    labels.restart.position.set(next.restart.cx, next.restart.cy);
  }

  return {
    container,
    syncLayout(next, nextMessages) {
      layout = next;
      labels.left.text = nextMessages.left;
      labels.right.text = nextMessages.right;
      labels.attack.text = nextMessages.attack;
      labels.restart.text = nextMessages.restart;
      paint(next);
    },
    destroy() {
      window.removeEventListener("blur", onBlur);
      container.destroy({ children: true });
    },
  };
}
