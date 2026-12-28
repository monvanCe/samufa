/** Dövüş ayarları: mesafeler dünya birimi, süreler saniye. */
export const TUNING = {
  maxHp: 100,
  damage: 25,
  arenaMin: 0,
  arenaMax: 10,
  playerStartX: 3,
  botStartX: 7,
  walkSpeed: 3,
  minDistance: 0.8,
  reach: 1.6,
  attackDuration: 0.45,
  hitTime: 0.25,
  clashWindow: 0.12,
  clashDuration: 0.3,
  clashPush: 0.5,
  recoverDuration: 0.35,
  botThinkMin: 0.34,
  botThinkMax: 0.58,
  botAttackChance: 0.5,
  botRetreatChance: 0.28,
} as const;

/** Kayan nokta birikiminde sınırların bir adım kaymasını önler. */
export const EPSILON = 1e-9;
