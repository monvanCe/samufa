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
  addShake,
  clashContact,
  contactBurst,
  createEffectsView,
  createEffectsWorld,
  emitAttackBlur,
  hitContact,
  resetEffectsWorld,
  shakeOffset,
  updateEffects,
  updateSwordTrail,
  victimGlow,
} from "@shared/effects";
import { layoutFightButtons } from "../components/button-layout";
import { drawFightBackground } from "../components/draw-background";
import { drawHealthBars, healthBarMetrics } from "../components/draw-health-bars";
import { createFightControls } from "../components/fight-controls";
import { createKeyboardHints } from "../components/keyboard-hints";
import { createResultOverlay } from "../components/result-overlay";
import { TUNING } from "../consts/tuning";
import { fightMessages } from "../localization/messages";
import { detectFightEvents, worldToLayerX } from "./fight-events";
import { createTimeFeel } from "./time-feel";

const SKELETON_TIMING: Characters.SkeletonTiming = {
  hitTime: TUNING.hitTime,
  clashDuration: TUNING.clashDuration,
  recoverDuration: TUNING.recoverDuration,
  whiffRecoverDuration: TUNING.whiffRecoverDuration,
  hitStunDuration: TUNING.hitStunDuration,
};

/** Vuruşun kılıç savurma kısmı başlar (iskelet hazırlık süresinden sonra); iz ve hız çizgileri buradan başlar. */
const STRIKE_START = 0.12;
const BLUR_START = 0.08;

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
  const effectsView = createEffectsView();
  layerFighters.addChild(
    effectsView.back,
    playerGfx,
    botGfx,
    effectsView.trail,
    playerBlade,
    botBlade,
    effectsView.front,
  );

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
  let lastFightKey = "";

  let camera = initialFightCamera();
  let layout = layoutFightButtons(app.screen.width, app.screen.height);
  let laidOutWidth = -1;
  let laidOutHeight = -1;
  let metrics = healthBarMetrics(app.screen.width, app.screen.height, 0);
  let hudKey = "";

  function resetPresentation(): void {
    resetEffectsWorld(effects, effectSeed);
    resetCameraFeel(cameraFeel);
    timeFeel.reset();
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

  interface SceneRigs {
    player: Characters.Rig;
    bot: Characters.Rig;
    playerFacing: -1 | 1;
    botFacing: -1 | 1;
  }

  /** Verilen simülasyon durumunun, şu anki kameraya göre katman pikseli iskeletleri. */
  function rigsFor(state: Fight.State): SceneRigs {
    const scale = camera.zoom;
    const unit = worldUnitScale(scale, PX_PER_UNIT);
    const baseY = -GROUND_OFFSET_PX * scale;
    const playerFacing: -1 | 1 = state.player.x <= state.bot.x ? 1 : -1;
    const botFacing: -1 | 1 = state.bot.x >= state.player.x ? -1 : 1;
    const rigOf = (fighter: Fight.Fighter, facing: -1 | 1): Characters.Rig =>
      computeRig({
        x: worldToLayerX(fighter.x, camera.centerX, unit),
        baseY,
        scale,
        facing,
        pose: poseForPhase({
          phase: fighter.phase,
          phaseTime: fighter.phaseTime,
          facing,
          moving: fighter.phase === "move",
          whiffed: fighter.whiffed,
          timing: SKELETON_TIMING,
        }),
      });
    return {
      player: rigOf(state.player, playerFacing),
      bot: rigOf(state.bot, botFacing),
      playerFacing,
      botFacing,
    };
  }

  function blade(rig: Characters.Rig): Effects.Segment {
    return { base: rig.base, tip: rig.tip };
  }

  /** Olayı, oyuncunun son çizilen karesindeki (`before`) kılıç ve gövde konumlarından yerleştirir. */
  function applySceneEvent(
    event: ReturnType<typeof detectFightEvents>[number],
    before: Fight.State,
  ): void {
    timeFeel.onEvent(event);
    if (event.type === "death") {
      reactCamera(cameraFeel, "death", reducedMotion);
      return;
    }
    if (event.type === "whiff") {
      return;
    }
    const S = camera.zoom;
    const rigs = rigsFor(before);
    if (event.type === "clash") {
      contactBurst(effects, clashContact(blade(rigs.player), blade(rigs.bot)), "clash", S);
      addShake(effects, reducedMotion ? 0 : 6);
      reactCamera(cameraFeel, "clash", reducedMotion);
      return;
    }
    const attackerRig = event.victim === "player" ? rigs.bot : rigs.player;
    const victimRig = event.victim === "player" ? rigs.player : rigs.bot;
    const palette = (event.victim === "player" ? PLAYER_SAMURAI : BOT_SAMURAI).palette;
    contactBurst(effects, hitContact(blade(attackerRig), victimRig.torso), "hit", S);
    const chest: Effects.Vec = [
      (victimRig.shoulder[0] + victimRig.hip[0]) / 2,
      (victimRig.shoulder[1] + victimRig.hip[1]) / 2,
    ];
    victimGlow(effects, chest, palette.edge, S);
    addShake(effects, reducedMotion ? 0 : 9);
    reactCamera(cameraFeel, "hit", reducedMotion, event.victim === "player" ? -1 : 1);
  }

  function feedFighterEffects(
    side: Effects.Side,
    fighter: Fight.Fighter,
    rig: Characters.Rig,
    facing: -1 | 1,
    tint: number,
    frameDt: number,
  ): void {
    const striking = fighter.phase === "attack" && fighter.phaseTime >= STRIKE_START;
    updateSwordTrail(effects, side, striking ? blade(rig) : null);
    const lunging =
      fighter.phase === "attack" &&
      fighter.phaseTime >= BLUR_START &&
      fighter.phaseTime <= TUNING.hitTime + 0.1;
    if (lunging && !reducedMotion) {
      emitAttackBlur(
        effects,
        {
          side,
          shoulder: rig.shoulder,
          hip: rig.hip,
          foot: rig.legs[1].foot,
          facing,
          tint,
          scale: camera.zoom,
        },
        frameDt,
      );
    }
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

    const rigs = rigsFor(state);
    feedFighterEffects(
      "player",
      state.player,
      rigs.player,
      rigs.playerFacing,
      PLAYER_SAMURAI.palette.edge,
      frameDt,
    );
    feedFighterEffects(
      "bot",
      state.bot,
      rigs.bot,
      rigs.botFacing,
      BOT_SAMURAI.palette.edge,
      frameDt,
    );

    drawSamurai({
      graphics: playerGfx,
      bladeGraphics: playerBlade,
      screenX: localX(state.player.x),
      baseY,
      pixelScale: scale,
      facing: rigs.playerFacing,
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
      facing: rigs.botFacing,
      fighter: state.bot,
      moving: state.bot.phase === "move",
      timing: SKELETON_TIMING,
      definition: BOT_SAMURAI,
    });

    effectsView.draw(effects, scale);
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
        applySceneEvent(event, prevSim);
      }
      prevSim = sim;

      advanceCameraFeel(cameraFeel, frameDt);
      updateEffects(effects, frameDt, { scale: camera.zoom, groundY: 0 });

      camera = computeFightCamera(cameraInput(frameDt, sim));
      paintFighters(sim, frameDt);
      syncHud(centralState.getState().fight);
    },

    destroy(): void {
      app.renderer.off("resize", onRendererResize);
      controls.destroy();
      keyboardHints.destroy();
      result.destroy();
      effectsView.destroy();
      layerFighters.destroy({ children: true });
      layerBg.destroy({ children: true });
      layerHud.destroy({ children: true });
    },
  };
}
