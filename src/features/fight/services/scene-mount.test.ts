import { describe, expect, it, vi } from "vitest";
import { createCentralState } from "@app-shared/central-state";
import { mountFight } from "./mount";
import { mountFightScene } from "./scene-mount";

describe("mountFightScene", () => {
  it("bir kare çizim yapıp yok olur", () => {
    vi.stubGlobal("window", {
      addEventListener: () => {},
      removeEventListener: () => {},
    });
    const cs = createCentralState();
    const fightMount = mountFight(cs, 2);
    const app = {
      screen: { width: 800, height: 600 },
      stage: { addChild() {} },
    };
    const scene = mountFightScene(app as never, cs, fightMount);
    scene.onFrame(1 / 60);
    scene.onResize();
    scene.destroy();
    fightMount.destroy();
    expect(cs.getState().fight).toBeUndefined();
  });
});
