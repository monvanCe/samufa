import { Container, Text } from "pixi.js";

function prefersCoarsePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

/** Masaüstünde altta tuş ipuçları; dokunmatikte gizli. */
export function createKeyboardHints(
  root: Container,
  messages: FightUi.Messages,
): FightUi.KeyboardHints {
  const container = new Container();
  container.eventMode = "none";
  const label = new Text({
    text: messages.keyboardHints,
    style: { fill: 0x9aa8c8, fontSize: 13, fontWeight: "500" },
  });
  label.anchor.set(0.5, 1);
  container.addChild(label);
  root.addChild(container);

  return {
    container,
    sync(screenWidth: number, screenHeight: number): void {
      const show = !prefersCoarsePointer();
      container.visible = show;
      if (!show) return;
      label.position.set(screenWidth / 2, screenHeight - 10);
    },
    destroy(): void {
      container.destroy({ children: true });
    },
  };
}
