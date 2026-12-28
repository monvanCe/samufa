import type { Application } from "pixi.js";
import { Container, Graphics, Text } from "pixi.js";
import {
  BOT_SAMURAI,
  computeRig,
  drawSamurai,
  GROUND_OFFSET_PX,
  PLAYER_SAMURAI,
  PX_PER_UNIT,
  poseForPhase,
} from "@shared/characters";
import {
  advanceCameraFeel,
  computeFightCamera,
  createCameraFeel,
  initialFightCamera,
  reactCamera,
  resetCameraFeel,
  worldUnitScale,
} from "@shared/camera";
import {
  addFlash,
  addShake,
  createEffectsWorld,
  drawEffects,
  maybePushSwordTrail,
  resetEffectsWorld,
  resetTrailCooldown,
  shakeOffset,
  spawnRing,
  sparkBurst,
  updateEffects,
} from "@shared/effects";
import { layoutFightButtons } from "../components/button-layout";
import { drawFightBackground } from "../components/draw-background";
import { drawHealthBars, healthBarMetrics } from "../components/draw-health-bars";
import { createFightControls } from "../components/fight-controls";
import { createKeyboardHints } from "../components/keyboard-hints";
import { createResultOverlay } from "../components/result-overlay";
import { TUNING } from "../consts/tuning";
import { fightMessages } from "../localization/messages";
import { contactLayerY, detectFightEvents, worldToLayerX } from "./fight-events";
import { createTimeFeel } from "./time-feel";

const SKELETON_TIMING: Characters.SkeletonTiming = {
  hitTime: TUNING.hitTime,
  clashDuration: TUNING.clashDuration,
  recoverDuration: TUNING.recoverDuration,
  whiffRecoverDuration: TUNING.whiffRecoverDuration,
  hitStunDuration: TUNING.hitStunDuration,
};

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function mountFightScene(
  app: Application,
  centralState: CentralState.API,
  fightMount: Fight.Mount,
  effectSeed = 1,
): FightUi.SceneMount {
  const messages = fightMessages();
  const reducedMotion = prefersReducedMotion();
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
  const effectsGfx = new Graphics();
  layerFighters.addChild(playerGfx, botGfx, playerBlade, botBlade, effectsGfx);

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
  const controls = createFightControls(centralState, layerHud);
  const keyboardHints = createKeyboardHints(layerHud, messages);

  const effects = createEffectsWorld(effectSeed);
  const cameraFeel = createCameraFeel();
  const timeFeel = createTimeFeel();
  let prevSim = fightMount.getState();
  let hitFlash = { player: 0, bot: 0 };
  let lastFightKey = "";

  let camera = initialFightCamera();
  let layout = layoutFightButtons(app.screen.width, app.screen.height);
  let laidOutWidth = -1;
  let laidOutHeight = -1;
  let metrics = healthBarMetrics(app.screen.width, app.screen.height, 0);
  let hudKey = "";

  function resetPresentation(): void {
    resetEffectsWorld(effects, effectSeed);
    resetTrailCooldown();
    resetCameraFeel(cameraFeel);
    timeFeel.reset();
    hitFlash = { player: 0, bot: 0 };
    prevSim = fightMount.getState();
    camera = initialFightCamera();
  }

  function cameraInput(frameDt: number, sim: Fight.State): Camera.Input {
    return {
      viewWidth: app.screen.width,
      viewHeight: app.screen.height,
      playerX: sim.player.x,
      botX: sim.bot.x,
      playerPhase: sim.player.phase,
      botPhase: sim.bot.phase,
      pxPerUnit: PX_PER_UNIT,
      prev: camera,
      dt: frameDt,
      feel: cameraFeel,
      reducedMotion,
    };
  }

  function applySceneEvent(
    event: ReturnType<typeof detectFightEvents>[number],
    scale: number,
    baseY: number,
    unit: number,
  ): void {
    timeFeel.onEvent(event);
    if (event.type === "death") {
      reactCamera(cameraFeel, "death", reducedMotion);
      return;
    }
    if (event.type === "whiff") {
      return;
    }
    const x = worldToLayerX(event.worldX, camera.centerX, unit);
    const y = contactLayerY(baseY, scale);
    if (event.type === "clash") {
      sparkBurst(effects, x, y, "clash");
      spawnRing(effects, x, y);
      addFlash(effects, 0.8);
      addShake(effects, reducedMotion ? 0 : 6);
      reactCamera(cameraFeel, "clash", reducedMotion);
      return;
    }
    sparkBurst(effects, x, y, "hit");
    addFlash(effects, 0.35);
    addShake(effects, reducedMotion ? 0 : 9);
    reactCamera(cameraFeel, "hit", reducedMotion);
    hitFlash[event.victim] = 1;
  }

  function tipForFighter(
    fighter: Fight.Fighter,
    worldX: number,
    facing: -1 | 1,
    scale: number,
    baseY: number,
    unit: number,
    moving: boolean,
  ): Characters.Point {
    const pose = poseForPhase({
      phase: fighter.phase,
      phaseTime: fighter.phaseTime,
      facing,
      moving,
      whiffed: fighter.whiffed,
      timing: SKELETON_TIMING,
    });
    const screenX = worldToLayerX(worldX, camera.centerX, unit);
    return computeRig({ x: screenX, baseY, scale, facing, pose }).tip;
  }

  function ensureLayout(): void {
    const { width, height } = app.screen;
    if (width === laidOutWidth && height === laidOutHeight) {
      return;
    }
    laidOutWidth = width;
    laidOutHeight = height;
    layout = layoutFightButtons(width, height);
    controls.syncLayout(layout);
    keyboardHints.sync(width, height);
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
    const showResult = slice?.status === "over" && !timeFeel.deathSlowActive();
    result.sync(showResult, slice?.winner ?? null, layout, messages, app.screen);
  }

  function paintFighters(state: Fight.State, frameDt: number): void {
    const scale = camera.zoom;
    const unit = worldUnitScale(scale, PX_PER_UNIT);
    const shake = shakeOffset(effects, performance.now());
    layerFighters.position.set(app.screen.width / 2 + shake.x, layout.groundY + shake.y);
    layerBg.position.set(shake.x, shake.y);
    layerFighters.rotation = camera.rotation;
    const baseY = -GROUND_OFFSET_PX * scale;
    const localX = (worldX: number): number => worldToLayerX(worldX, camera.centerX, unit);

    const playerFacing: -1 | 1 = state.player.x <= state.bot.x ? 1 : -1;
    const botFacing: -1 | 1 = state.bot.x >= state.player.x ? -1 : 1;

    const playerTip = tipForFighter(
      state.player,
      state.player.x,
      playerFacing,
      scale,
      baseY,
      unit,
      state.player.phase === "move",
    );
    const botTip = tipForFighter(
      state.bot,
      state.bot.x,
      botFacing,
      scale,
      baseY,
      unit,
      state.bot.phase === "move",
    );
    maybePushSwordTrail(
      effects,
      "player",
      playerTip[0],
      playerTip[1],
      frameDt,
      state.player.phase === "attack",
    );
    maybePushSwordTrail(
      effects,
      "bot",
      botTip[0],
      botTip[1],
      frameDt,
      state.bot.phase === "attack",
    );

    drawSamurai({
      graphics: playerGfx,
      bladeGraphics: playerBlade,
      screenX: localX(state.player.x),
      baseY,
      pixelScale: scale,
      facing: playerFacing,
      fighter: state.player,
      moving: state.player.phase === "move",
      timing: SKELETON_TIMING,
      definition: PLAYER_SAMURAI,
      hitFlash: hitFlash.player,
    });
    drawSamurai({
      graphics: botGfx,
      bladeGraphics: botBlade,
      screenX: localX(state.bot.x),
      baseY,
      pixelScale: scale,
      facing: botFacing,
      fighter: state.bot,
      moving: state.bot.phase === "move",
      timing: SKELETON_TIMING,
      definition: BOT_SAMURAI,
      hitFlash: hitFlash.bot,
    });

    drawEffects({ graphics: effectsGfx, world: effects, pixelScale: scale });
  }

  const onRendererResize = (): void => ensureLayout();
  app.renderer.on("resize", onRendererResize);

  ensureLayout();
  camera = computeFightCamera(cameraInput(1 / 60, prevSim));
  paintFighters(prevSim, 1 / 60);
  syncHud(centralState.getState().fight);

  return {
    onFrame(frameDt: number): void {
      ensureLayout();
      keyboardHints.sync(app.screen.width, app.screen.height);

      const fightKey = `${centralState.getState().fight?.playerHp}|${centralState.getState().fight?.status}|${centralState.getState().fight?.time}`;
      if (
        fightKey !== lastFightKey &&
        centralState.getState().fight?.playerHp === TUNING.maxHp &&
        centralState.getState().fight?.botHp === TUNING.maxHp &&
        centralState.getState().fight?.time === 0
      ) {
        resetPresentation();
      }
      lastFightKey = fightKey;

      const simDt = timeFeel.simDt(frameDt);
      fightMount.onFrame(simDt);
      const sim = fightMount.getState();

      const gap = sim.bot.x - sim.player.x;
      if (!reducedMotion && gap <= TUNING.reach + 0.2) {
        if (sim.player.phase === "attack" || sim.bot.phase === "attack") {
          reactCamera(cameraFeel, "approach", false);
        }
      }

      for (const event of detectFightEvents(prevSim, sim)) {
        const scale = camera.zoom;
        const baseY = -GROUND_OFFSET_PX * scale;
        const unit = worldUnitScale(scale, PX_PER_UNIT);
        applySceneEvent(event, scale, baseY, unit);
      }
      prevSim = sim;

      advanceCameraFeel(cameraFeel, frameDt);
      updateEffects(effects, frameDt);
      hitFlash.player *= 0.82 ** (frameDt * 60);
      hitFlash.bot *= 0.82 ** (frameDt * 60);

      camera = computeFightCamera(cameraInput(frameDt, sim));
      paintFighters(sim, frameDt);
      syncHud(centralState.getState().fight);
    },

    destroy(): void {
      app.renderer.off("resize", onRendererResize);
      controls.destroy();
      keyboardHints.destroy();
      result.destroy();
      layerFighters.destroy({ children: true });
      layerBg.destroy({ children: true });
      layerHud.destroy({ children: true });
    },
  };
}
