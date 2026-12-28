import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Circle,
  Container,
  Graphics,
  Point,
  Rectangle,
  type Container as PixiContainer,
} from "pixi.js";
import { createCentralState } from "@app-shared/central-state";
import { layoutFightButtons } from "../components/button-layout";
import { mountFight } from "./mount";
import { mountFightScene } from "./scene-mount";

type ResizeListener = () => void;

function createApp(
  width: number,
  height: number,
): {
  app: { screen: { width: number; height: number }; stage: Container; renderer: unknown };
  resize(w: number, h: number): void;
  listeners: Set<ResizeListener>;
} {
  const listeners = new Set<ResizeListener>();
  const screen = { width, height };
  const stage = new Container();
  const renderer = {
    on: (_name: string, fn: ResizeListener) => listeners.add(fn),
    off: (_name: string, fn: ResizeListener) => listeners.delete(fn),
  };
  return {
    app: { screen, stage, renderer },
    resize(w, h) {
      screen.width = w;
      screen.height = h;
      for (const fn of listeners) fn();
    },
    listeners,
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

function hitAreas(node: PixiContainer): (Circle | Rectangle)[] {
  const own =
    node.hitArea instanceof Circle || node.hitArea instanceof Rectangle ? [node.hitArea] : [];
  return [...own, ...node.children.flatMap((child) => hitAreas(child as PixiContainer))];
}

function bounds(area: Circle | Rectangle): {
  left: number;
  right: number;
  top: number;
  bottom: number;
} {
  return area instanceof Circle
    ? {
        left: area.x - area.radius,
        right: area.x + area.radius,
        top: area.y - area.radius,
        bottom: area.y + area.radius,
      }
    : { left: area.x, right: area.x + area.width, top: area.y, bottom: area.y + area.height };
}

describe("mountFightScene", () => {
  it("bir kare çizip yok olur, resize dinleyicisini bırakır", () => {
    vi.stubGlobal("window", {
      addEventListener: () => {},
      removeEventListener: () => {},
      matchMedia: () => ({ matches: false }),
    });
    const cs = createCentralState();
    const fightMount = mountFight(cs, 2);
    const { app, listeners } = createApp(800, 600);
    const scene = mountFightScene(app as never, cs, fightMount);
    expect(listeners.size).toBe(1);
    scene.onFrame(1 / 60);
    scene.destroy();
    fightMount.destroy();
    expect(listeners.size).toBe(0);
    expect(cs.getState().fight).toBeUndefined();
  });

  it("pencere küçülünce düğmelerin dokunma alanları yeni boyuta göre yeniden yerleşir", () => {
    vi.stubGlobal("window", {
      addEventListener: () => {},
      removeEventListener: () => {},
      matchMedia: () => ({ matches: false }),
    });
    const cs = createCentralState();
    const fightMount = mountFight(cs, 2);
    const { app, resize } = createApp(1280, 720);
    const scene = mountFightScene(app as never, cs, fightMount);
    scene.onFrame(1 / 60);

    const inside = (w: number, h: number): void => {
      const areas = hitAreas(app.stage);
      expect(areas.length).toBeGreaterThanOrEqual(4);
      for (const area of areas) {
        const b = bounds(area);
        expect(b.left).toBeGreaterThanOrEqual(0);
        expect(b.top).toBeGreaterThanOrEqual(0);
        expect(b.right).toBeLessThanOrEqual(w);
        expect(b.bottom).toBeLessThanOrEqual(h);
      }
    };
    inside(1280, 720);
    const before = hitAreas(app.stage).map((a) => bounds(a).right);

    resize(900, 500);
    inside(900, 500);
    expect(hitAreas(app.stage).map((a) => bounds(a).right)).not.toEqual(before);

    scene.destroy();
    fightMount.destroy();
  });

  it("yeniden yerleşimde restart simgesi eski piksel konumunda çizili kalmaz", () => {
    vi.stubGlobal("window", {
      addEventListener: () => {},
      removeEventListener: () => {},
      matchMedia: () => ({ matches: false }),
    });
    const cs = createCentralState();
    const fightMount = mountFight(cs, 2);
    const { app, resize } = createApp(1280, 720);
    const scene = mountFightScene(app as never, cs, fightMount);
    scene.onFrame(1 / 60);

    const large = layoutFightButtons(1280, 720);
    resize(900, 500);
    scene.onFrame(1 / 60);
    const small = layoutFightButtons(900, 500);

    const hud = app.stage.children[2] as Container;
    const controlRoot = hud.children.find(
      (c): c is Container =>
        c instanceof Container &&
        c.children.length === 4 &&
        c.children.every((ch) => ch instanceof Graphics),
    );
    expect(controlRoot).toBeDefined();
    const g = controlRoot!.children[3] as Graphics;
    expect(g.containsPoint(new Point(large.restart.cx, large.restart.cy))).toBe(false);
    expect(g.containsPoint(new Point(small.restart.cx, small.restart.cy))).toBe(true);

    scene.destroy();
    fightMount.destroy();
  });
});
