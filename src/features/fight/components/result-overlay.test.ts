import "pixi.js/events";
import { describe, expect, it } from "vitest";
import { Container, EventBoundary, Rectangle } from "pixi.js";
import { createCentralState } from "@app-shared/central-state";
import { fightMessages } from "../localization/messages";
import { layoutFightButtons } from "./button-layout";
import { createResultOverlay } from "./result-overlay";

describe("createResultOverlay", () => {
  const messages = fightMessages("tr");
  const screen = { width: 1280, height: 720 };

  function setup(): {
    cs: CentralState.API;
    root: Container;
    overlay: FightUi.ResultOverlay;
    layout: FightUi.ButtonLayout;
  } {
    const cs = createCentralState();
    const root = new Container();
    const overlay = createResultOverlay(cs, root);
    return { cs, root, overlay, layout: layoutFightButtons(screen.width, screen.height) };
  }

  it("dövüş sürerken görünmez ve olay almaz", () => {
    const { root, overlay, layout } = setup();
    overlay.sync(false, null, layout, messages, screen);
    expect(overlay.container.visible).toBe(false);
    expect(
      new EventBoundary(root).hitTest(layout.resultRestart.cx, layout.resultRestart.cy),
    ).toBeNull();
  });

  it("bitince ekranın ortasındaki düğme dokunuşu alır, başlığın altında durur", () => {
    const { cs, root, overlay, layout } = setup();
    cs.setState({ fight: { reload: false } });
    overlay.sync(true, "bot", layout, messages, screen);
    expect(overlay.container.visible).toBe(true);

    const button = overlay.container.children.find((c) => c.hitArea instanceof Rectangle);
    expect(button).toBeDefined();
    const area = button!.hitArea as Rectangle;
    expect(area.x + area.width / 2).toBe(screen.width / 2);
    expect(area.y + area.height / 2).toBe(screen.height / 2);
    expect(layout.resultTitle.y).toBeLessThan(area.y);

    const boundary = new EventBoundary(root);
    expect(boundary.hitTest(layout.resultRestart.cx, layout.resultRestart.cy)).toBe(button);
    button!.emit("pointerdown", { stopPropagation: () => {} } as never);
    expect((cs.getState().fight as CentralState.FightSlice | undefined)?.reload).toBe(true);
  });

  it("boyut değişince düğmenin dokunma alanı yeni ortaya taşınır", () => {
    const { root, overlay } = setup();
    overlay.sync(true, "player", layoutFightButtons(1280, 720), messages, screen);
    const small = { width: 900, height: 500 };
    overlay.sync(true, "player", layoutFightButtons(small.width, small.height), messages, small);
    const button = overlay.container.children.find((c) => c.hitArea instanceof Rectangle)!;
    const area = button.hitArea as Rectangle;
    expect(area.x + area.width / 2).toBe(450);
    expect(area.y + area.height / 2).toBe(250);
    expect(new EventBoundary(root).hitTest(450, 250)).toBe(button);
  });
});
