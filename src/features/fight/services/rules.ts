import { clamp } from "@app-shared/utils";
import { EPSILON, TUNING } from "../consts/tuning";

type Inputs = Record<Fight.Side, Fight.Input>;

function createFighter(x: number): Fight.Fighter {
  return { x, hp: TUNING.maxHp, phase: "idle", phaseTime: 0, whiffed: false };
}

export function createInitialState(): Fight.State {
  return {
    status: "fighting",
    winner: null,
    time: 0,
    player: createFighter(TUNING.playerStartX),
    bot: createFighter(TUNING.botStartX),
  };
}

export function cloneState(state: Fight.State): Fight.State {
  return { ...state, player: { ...state.player }, bot: { ...state.bot } };
}

function enter(fighter: Fight.Fighter, phase: Fight.Phase): void {
  fighter.phase = phase;
  fighter.phaseTime = 0;
  fighter.whiffed = false;
}

function recoverTime(fighter: Fight.Fighter): number {
  return fighter.whiffed ? TUNING.whiffRecoverDuration : TUNING.recoverDuration;
}

function advancePhase(fighter: Fight.Fighter, dt: number): void {
  fighter.phaseTime += dt;
  const elapsed = fighter.phaseTime + EPSILON;
  if (fighter.phase === "attack" && elapsed >= TUNING.attackDuration) {
    const whiffed = fighter.whiffed;
    enter(fighter, "recover");
    fighter.whiffed = whiffed;
  } else if (
    (fighter.phase === "clash" && elapsed >= TUNING.clashDuration) ||
    (fighter.phase === "hit" && elapsed >= TUNING.hitStunDuration) ||
    (fighter.phase === "recover" && elapsed >= recoverTime(fighter))
  ) {
    enter(fighter, "idle");
  }
}

function applyInput(fighter: Fight.Fighter, input: Fight.Input, dt: number): void {
  if (fighter.phase !== "idle" && fighter.phase !== "move") {
    return;
  }
  if (input.attack) {
    enter(fighter, "attack");
    return;
  }
  const phase = input.move === 0 ? "idle" : "move";
  if (fighter.phase !== phase) {
    enter(fighter, phase);
  }
  fighter.x = clamp(
    fighter.x + input.move * TUNING.walkSpeed * dt,
    TUNING.arenaMin,
    TUNING.arenaMax,
  );
}

/** Player solda, bot sağda kalır; fazla yaklaşma iki tarafa eşit paylaştırılır. */
function keepApart(player: Fight.Fighter, bot: Fight.Fighter): void {
  if (bot.x - player.x >= TUNING.minDistance) {
    return;
  }
  const half = TUNING.minDistance / 2;
  const center = clamp((player.x + bot.x) / 2, TUNING.arenaMin + half, TUNING.arenaMax - half);
  player.x = center - half;
  bot.x = center + half;
}

/** Vuruş anı bu adımda geçildiyse true; böylece bir saldırı en fazla bir kez vurur. */
function reachesHit(fighter: Fight.Fighter, dt: number): boolean {
  const now = fighter.phaseTime + EPSILON;
  return fighter.phase === "attack" && now >= TUNING.hitTime && now - dt < TUNING.hitTime;
}

function takeHit(fighter: Fight.Fighter): void {
  fighter.hp = Math.max(0, fighter.hp - TUNING.damage);
  enter(fighter, fighter.hp === 0 ? "dead" : "hit");
}

function resolveHits(player: Fight.Fighter, bot: Fight.Fighter, dt: number): void {
  const playerHits = reachesHit(player, dt);
  const botHits = reachesHit(bot, dt);
  if (!playerHits && !botHits) {
    return;
  }
  if (bot.x - player.x > TUNING.reach + EPSILON) {
    player.whiffed ||= playerHits;
    bot.whiffed ||= botHits;
    return;
  }

  const bothAttack = player.phase === "attack" && bot.phase === "attack";
  const gap = Math.abs(player.phaseTime - bot.phaseTime);
  if (bothAttack && gap <= TUNING.clashWindow + EPSILON) {
    enter(player, "clash");
    enter(bot, "clash");
    player.x = Math.max(TUNING.arenaMin, player.x - TUNING.clashPush);
    bot.x = Math.min(TUNING.arenaMax, bot.x + TUNING.clashPush);
    return;
  }

  if (playerHits) takeHit(bot);
  if (botHits) takeHit(player);
}

/** Tek simülasyon adımı. İki tarafın girdisi de dışarıdan gelir; verilen durum değişmez. */
export function advance(state: Fight.State, inputs: Inputs, dt: number): Fight.State {
  if (state.status === "over") {
    return state;
  }
  const next = cloneState(state);
  const { player, bot } = next;
  next.time += dt;

  advancePhase(player, dt);
  advancePhase(bot, dt);
  applyInput(player, inputs.player, dt);
  applyInput(bot, inputs.bot, dt);
  keepApart(player, bot);
  resolveHits(player, bot, dt);

  if (player.phase === "dead" || bot.phase === "dead") {
    next.status = "over";
    next.winner = player.phase === "dead" ? "bot" : "player";
  }
  return next;
}
