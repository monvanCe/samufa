import { Circle, Container, Graphics, Text, type FederatedPointerEvent } from "pixi.js";

type MovePointer = CentralState.FightSlice["input"]["movePointer"];
type ButtonId = "left" | "right" | "attack" | "restart";

const BUTTON_IDS: readonly ButtonId[] = ["left", "right", "attack", "restart"];

function pointerDirection(left: boolean, right: boolean): MovePointer {
  if (left === right) {
    return 0;
  }
  return left ? -1 : 1;
}

function drawCircleButton(g: Graphics, c: FightUi.ButtonCircle, active: boolean): void {
  g.clear();
  g.circle(c.cx, c.cy, c.r);
  g.fill({ color: active ? 0x3a4f7a : 0x1a2138, alpha: 0.92 });
  g.circle(c.cx, c.cy, c.r);
  g.stroke({ width: 2, color: 0xffffff, alpha: active ? 0.5 : 0.22 });
}

/**
 * Ekran düğmeleri. Düğme Graphics'leri ve etiketleri bir kez kurulur; yerleşim değişince
 * yalnızca yeniden çizilir ve hitArea güncellenir. Etiketler olay almaz: aksi halde üstteki
 * Text, altındaki düğmenin dokunuşunu yutar.
 */
export function createFightControls(
  centralState: CentralState.API,
  root: Container,
  messages: FightUi.Messages,
): FightUi.Controls {
  const held = { left: false, right: false };
  const container = new Container();
  container.eventMode = "passive";
  root.addChild(container);

  const buttons = {} as Record<ButtonId, Graphics>;
  const labels = {} as Record<ButtonId, Text>;
  for (const id of BUTTON_IDS) {
    const g = new Graphics();
    g.eventMode = "static";
    g.cursor = "pointer";
    buttons[id] = g;
    const t = new Text({ text: messages[id], style: { fill: 0xffffff, fontSize: 16 } });
    t.anchor.set(0.5);
    t.eventMode = "none";
    labels[id] = t;
    container.addChild(g, t);
  }

  let layout: FightUi.ButtonLayout | null = null;

  const publishMove = (): void => {
    centralState.setState({
      fight: { input: { movePointer: pointerDirection(held.left, held.right) } },
    });
  };

  const paint = (): void => {
    if (!layout) {
      return;
    }
    drawCircleButton(buttons.left, layout.left, held.left);
    drawCircleButton(buttons.right, layout.right, held.right);
    drawCircleButton(buttons.attack, layout.attack, false);
    drawCircleButton(buttons.restart, layout.restart, false);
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
    centralState.setState({ fight: { input: { attack: true } } });
  });
  buttons.restart.on("pointerdown", (e: FederatedPointerEvent) => {
    e.stopPropagation();
    centralState.setState({ fight: { reload: true } });
  });

  const onBlur = (): void => {
    if (!held.left && !held.right) {
      return;
    }
    held.left = false;
    held.right = false;
    publishMove();
    paint();
  };
  window.addEventListener("blur", onBlur);

  return {
    container,
    syncLayout(next, nextMessages) {
      layout = next;
      for (const id of BUTTON_IDS) {
        const c = next[id];
        labels[id].text = nextMessages[id];
        labels[id].style.fontSize = Math.max(14, Math.min(22, c.r * 0.36));
        labels[id].position.set(c.cx, c.cy);
        buttons[id].hitArea = new Circle(c.cx, c.cy, c.r);
      }
      paint();
    },
    destroy() {
      window.removeEventListener("blur", onBlur);
      container.destroy({ children: true });
    },
  };
}
