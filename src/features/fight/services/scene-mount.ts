import type { Application } from "pixi.js";
import { Container, Graphics, Text } from "pixi.js";
import {
  BOT_SAMURAI,
  drawSamurai,
  GROUND_OFFSET_PX,
  PLAYER_SAMURAI,
  PX_PER_UNIT,
} from "@shared/characters";
import { computeFightCamera, initialFightCamera, worldUnitScale } from "@shared/camera";
import { layoutFightButtons } from "../components/button-layout";
import { drawFightBackground } from "../components/draw-background";
import { drawHealthBars, healthBarMetrics } from "../components/draw-health-bars";
import { createFightControls } from "../components/fight-controls";
import { createResultOverlay } from "../components/result-overlay";
import { TUNING } from "../consts/tuning";
import { fightMessages } from "../localization/messages";

const SKELETON_TIMING: Characters.SkeletonTiming = {
  hitTime: TUNING.hitTime,
  clashDuration: TUNING.clashDuration,
  recoverDuration: TUNING.recoverDuration,
  whiffRecoverDuration: TUNING.whiffRecoverDuration,
  hitStunDuration: TUNING.hitStunDuration,
};

export function mountFightScene(
  app: Application,
  centralState: CentralState.API,
  fightMount: Fight.Mount,
): FightUi.SceneMount {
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
  const playerBlade = new Graphics();
  const botBlade = new Graphics();
  layerFighters.addChild(playerGfx, botGfx, playerBlade, botBlade);

  const hpGfx = new Graphics();
  const hpPlayerLabel = new Text({
    text: messages.playerLabel,
    style: { fill: 0xf0a090, fontSize: 14, fontWeight: "600" },
  });
  const hpBotLabel = new Text({
    text: messages.botLabel,
    style: { fill: 0x90b8f0, fontSize: 14, fontWeight: "600" },
  });
  hpPlayerLabel.eventMode = "none";
  hpBotLabel.eventMode = "none";
  hpBotLabel.anchor.set(1, 0);
  layerHud.addChild(hpGfx, hpPlayerLabel, hpBotLabel);

  const result = createResultOverlay(centralState, layerHud);
  const controls = createFightControls(centralState, layerHud, messages);

  let camera = initialFightCamera();
  let layout = layoutFightButtons(app.screen.width, app.screen.height);
  let laidOutWidth = -1;
  let laidOutHeight = -1;
  let metrics = healthBarMetrics(app.screen.width, app.screen.height, 0);
  let hudKey = "";

  function cameraInput(dt: number, sim: Fight.State): Camera.Input {
    return {
      viewWidth: app.screen.width,
      viewHeight: app.screen.height,
      playerX: sim.player.x,
      botX: sim.bot.x,
      pxPerUnit: PX_PER_UNIT,
      prev: camera,
      dt,
    };
  }

  /** Boyut değiştiyse düğmeleri, barları, arka planı ve sonuç ekranını yeniden yerleştirir. */
  function ensureLayout(): void {
    const { width, height } = app.screen;
    if (width === laidOutWidth && height === laidOutHeight) {
      return;
    }
    laidOutWidth = width;
    laidOutHeight = height;
    layout = layoutFightButtons(width, height);
    controls.syncLayout(layout, messages);
    drawFightBackground(background, width, height, layout.groundY);
    metrics = healthBarMetrics(width, height, layout.restart.r * 2 + 16);
    hpPlayerLabel.style.fontSize = metrics.labelSize;
    hpBotLabel.style.fontSize = metrics.labelSize;
    hpPlayerLabel.position.set(metrics.pad, metrics.labelY);
    hpBotLabel.position.set(width - metrics.pad, metrics.labelY);
    hudKey = "";
  }

  function syncHud(slice: CentralState.FightSlice | undefined): void {
    const playerHp = slice?.playerHp ?? TUNING.maxHp;
    const botHp = slice?.botHp ?? TUNING.maxHp;
    const key = `${playerHp}|${botHp}|${laidOutWidth}x${laidOutHeight}`;
    if (key !== hudKey) {
      hudKey = key;
      drawHealthBars(hpGfx, metrics, app.screen.width, playerHp, botHp);
    }
    result.sync(slice?.status === "over", slice?.winner ?? null, layout, messages, app.screen);
  }

  function paintFighters(state: Fight.State): void {
    const scale = camera.zoom;
    const unit = worldUnitScale(scale, PX_PER_UNIT);
    layerFighters.position.set(app.screen.width / 2, layout.groundY);
    layerFighters.rotation = camera.rotation;
    const baseY = -GROUND_OFFSET_PX * scale;
    const localX = (worldX: number): number => (worldX - camera.centerX) * unit;

    drawSamurai({
      graphics: playerGfx,
      bladeGraphics: playerBlade,
      screenX: localX(state.player.x),
      baseY,
      pixelScale: scale,
      facing: state.player.x <= state.bot.x ? 1 : -1,
      fighter: state.player,
      moving: state.player.phase === "move",
      timing: SKELETON_TIMING,
      definition: PLAYER_SAMURAI,
    });
    drawSamurai({
      graphics: botGfx,
      bladeGraphics: botBlade,
      screenX: localX(state.bot.x),
      baseY,
      pixelScale: scale,
      facing: state.bot.x >= state.player.x ? -1 : 1,
      fighter: state.bot,
      moving: state.bot.phase === "move",
      timing: SKELETON_TIMING,
      definition: BOT_SAMURAI,
    });
  }

  const onRendererResize = (): void => ensureLayout();
  app.renderer.on("resize", onRendererResize);

  ensureLayout();
  const first = fightMount.getState();
  camera = computeFightCamera(cameraInput(10, first));
  paintFighters(first);
  syncHud(centralState.getState().fight);

  return {
    onFrame(dt: number): void {
      ensureLayout();
      const sim = fightMount.getState();
      camera = computeFightCamera(cameraInput(dt, sim));
      paintFighters(sim);
      syncHud(centralState.getState().fight);
    },

    destroy(): void {
      app.renderer.off("resize", onRendererResize);
      controls.destroy();
      result.destroy();
      layerFighters.destroy({ children: true });
      layerBg.destroy({ children: true });
      layerHud.destroy({ children: true });
    },
  };
}
