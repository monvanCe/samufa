import { Container, Graphics, Rectangle, Text, type FederatedPointerEvent } from "pixi.js";

/** Sonuç ekranı: örtü, başlık ve ortada büyük "Yeniden başlat" düğmesi. */
export function createResultOverlay(
  centralState: CentralState.API,
  root: Container,
): FightUi.ResultOverlay {
  const container = new Container();
  container.visible = false;
  container.eventMode = "passive";
  root.addChild(container);

  const veil = new Graphics();
  veil.eventMode = "none";
  const title = new Text({ text: "", style: { fill: 0xffffff, fontSize: 40, fontWeight: "700" } });
  title.anchor.set(0.5);
  title.eventMode = "none";
  const button = new Graphics();
  button.eventMode = "static";
  button.cursor = "pointer";
  const label = new Text({ text: "", style: { fill: 0xffffff, fontSize: 24, fontWeight: "600" } });
  label.anchor.set(0.5);
  label.eventMode = "none";
  container.addChild(veil, title, button, label);

  button.on("pointerdown", (e: FederatedPointerEvent) => {
    e.stopPropagation();
    centralState.setState({ fight: { reload: true } });
  });

  let drawnKey = "";

  return {
    container,
    sync(visible, winner, layout, messages, screen) {
      container.visible = visible;
      if (!visible) {
        return;
      }
      const key = `${winner}|${messages.restart}|${screen.width}x${screen.height}`;
      if (key === drawnKey) {
        return;
      }
      drawnKey = key;

      const { cx, cy, width, height } = layout.resultRestart;
      title.text = winner === "player" ? messages.win : messages.lose;
      title.position.set(layout.resultTitle.x, layout.resultTitle.y);
      label.text = messages.restart;
      label.position.set(cx, cy);

      veil.clear();
      veil.rect(0, 0, screen.width, screen.height);
      veil.fill({ color: 0x000000, alpha: 0.5 });

      button.clear();
      button.roundRect(cx - width / 2, cy - height / 2, width, height, height / 2);
      button.fill({ color: 0x3a4f7a, alpha: 0.95 });
      button.roundRect(cx - width / 2, cy - height / 2, width, height, height / 2);
      button.stroke({ width: 3, color: 0xffffff, alpha: 0.6 });
      button.hitArea = new Rectangle(cx - width / 2, cy - height / 2, width, height);
    },
    destroy() {
      container.destroy({ children: true });
    },
  };
}
