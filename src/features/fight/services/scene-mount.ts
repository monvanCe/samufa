import type { Application } from "pixi.js";
import { Container, Graphics, Text } from "pixi.js";
import { BOT_SAMURAI, drawSamurai, PLAYER_SAMURAI } from "@shared/characters";
import { computeFightCamera, initialFightCamera, worldUnitScale } from "@shared/camera";
import { layoutFightButtons } from "../components/button-layout";
import { drawFightBackground } from "../components/draw-background";
import { drawHealthBars } from "../components/draw-health-bars";
import { createFightControls } from "../components/fight-controls";
import { createResultOverlay } from "../components/result-overlay";
import { TUNING } from "../consts/tuning";
import { fightMessages } from "../localization/messages";

const SKELETON_TIMING: Characters.SkeletonTiming = {
  hitTime: TUNING.hitTime,
  clashDuration: TUNING.clashDuration,
  recoverDuration: TUNING.recoverDuration,
};

export interface FightSceneMount {
  onFrame(dt: number): void;
  onResize(): void;
  destroy(): void;
}

export function mountFightScene(
  app: Application,
  centralState: CentralState.API,
  fightMount: Fight.Mount,
): FightSceneMount {
  const messages = fightMessages();
  const layerBg = new Container();
  const layerFighters = new Container();
  const layerHud = new Container();
  app.stage.eventMode = "static";
  app.stage.addChild(layerBg, layerFighters, layerHud);

  const background = new Graphics();
  layerBg.addChild(background);

  const playerGfx = new Graphics();
  const botGfx = new Graphics();
  layerFighters.addChild(playerGfx, botGfx);

  const hpGfx = new Graphics();
  const hpPlayerLabel = new Text({
    text: messages.playerLabel,
    style: { fill: 0xf0a090, fontSize: 12 },
  });
  const hpBotLabel = new Text({ text: messages.botLabel, style: { fill: 0x90b8f0, fontSize: 12 } });
  layerHud.addChild(hpGfx, hpPlayerLabel, hpBotLabel);

  const result = createResultOverlay(layerHud);
  const controls = createFightControls(centralState, layerHud, messages);

  let camera = initialFightCamera();
  let layout = layoutFightButtons(app.screen.width, app.screen.height);
  controls.syncLayout(layout, messages);

  function localX(worldX: number, unit: number): number {
    return (worldX - camera.centerX) * unit;
  }

  function syncLayout(): void {
    layout = layoutFightButtons(app.screen.width, app.screen.height);
    controls.syncLayout(layout, messages);
    drawFightBackground(background, app.screen.width, app.screen.height);
  }

  function syncHud(slice: CentralState.FightSlice | undefined): void {
    const playerHp = slice?.playerHp ?? TUNING.maxHp;
    const botHp = slice?.botHp ?? TUNING.maxHp;
    drawHealthBars(hpGfx, app.screen.width, playerHp, botHp);
    const pad = Math.max(12, app.screen.width * 0.02);
    hpPlayerLabel.position.set(pad, pad + 2);
    hpBotLabel.position.set(app.screen.width - pad, pad + 2);
    hpBotLabel.anchor.set(1, 0);
    result.sync(overVisible(slice), slice?.winner ?? null, layout, messages, app.screen);
  }

  function overVisible(slice: CentralState.FightSlice | undefined): boolean {
    return slice?.status === "over";
  }

  function bodyScale(): number {
    return Math.min(app.screen.width / 760, app.screen.height / 440);
  }

  function paintFighters(state: Fight.State, unit: number): void {
    const groundY = app.screen.height * 0.62;
    const S = bodyScale();
    layerFighters.position.set(app.screen.width / 2, groundY);
    layerFighters.rotation = camera.rotation;

    drawSamurai({
      graphics: playerGfx,
      screenX: localX(state.player.x, unit),
      baseY: 0,
      pixelScale: S,
      facing: state.player.x <= state.bot.x ? 1 : -1,
      fighter: state.player,
      moving: state.player.phase === "move",
      timing: SKELETON_TIMING,
      definition: PLAYER_SAMURAI,
    });
    drawSamurai({
      graphics: botGfx,
      screenX: localX(state.bot.x, unit),
      baseY: 0,
      pixelScale: S,
      facing: state.bot.x >= state.player.x ? -1 : 1,
      fighter: state.bot,
      moving: state.bot.phase === "move",
      timing: SKELETON_TIMING,
      definition: BOT_SAMURAI,
    });
  }

  syncLayout();
  syncHud(centralState.getState().fight);

  return {
    onFrame(dt: number): void {
      const sim = fightMount.getState();
      camera = computeFightCamera({
        viewWidth: app.screen.width,
        viewHeight: app.screen.height,
        playerX: sim.player.x,
        botX: sim.bot.x,
        prev: camera,
        dt,
      });
      paintFighters(sim, worldUnitScale(app.screen.width, camera.zoom));
      syncHud(centralState.getState().fight);
    },

    onResize(): void {
      syncLayout();
      syncHud(centralState.getState().fight);
    },

    destroy(): void {
      controls.destroy();
      result.destroy();
      layerFighters.destroy({ children: true });
      layerBg.destroy({ children: true });
      layerHud.destroy({ children: true });
    },
  };
}
