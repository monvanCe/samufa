import { Container, Graphics, Text, type Rectangle } from "pixi.js";
import type { FightMessages } from "../localization/messages";
import type { FightButtonLayout } from "./button-layout";

export interface ResultOverlay {
  container: Container;
  sync(
    visible: boolean,
    winner: Fight.Side | null,
    layout: FightButtonLayout,
    messages: FightMessages,
    screen: Rectangle,
  ): void;
  destroy(): void;
}

export function createResultOverlay(root: Container): ResultOverlay {
  const container = new Container();
  container.visible = false;
  container.eventMode = "none";
  root.addChild(container);

  const veil = new Graphics();
  const title = new Text({ text: "", style: { fill: 0xffffff, fontSize: 36, fontWeight: "700" } });
  const restart = new Text({ text: "", style: { fill: 0xffffff, fontSize: 22 } });
  title.anchor.set(0.5);
  restart.anchor.set(0.5);
  container.addChild(veil, title, restart);

  return {
    container,
    sync(visible, winner, layout, messages, screen) {
      container.visible = visible;
      if (!visible) {
        return;
      }
      title.text = winner === "player" ? messages.win : messages.lose;
      restart.text = messages.restart;
      veil.clear();
      veil.rect(0, 0, screen.width, screen.height);
      veil.fill({ color: 0x000000, alpha: 0.45 });
      title.position.set(screen.width / 2, screen.height * 0.32);
      restart.position.set(layout.restart.cx, layout.restart.cy - 70);
    },
    destroy() {
      container.destroy({ children: true });
    },
  };
}
