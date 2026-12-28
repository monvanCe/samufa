/** Dövüş ayarları: mesafeler dünya birimi, süreler saniye. */
export const TUNING = {
  maxHp: 100,
  damage: 20,
  arenaMin: 0,
  arenaMax: 10,
  playerStartX: 3,
  botStartX: 7,
  walkSpeed: 3,
  minDistance: 1.1,
  reach: 2,
  attackDuration: 0.45,
  hitTime: 0.25,
  clashWindow: 0.12,
  clashDuration: 0.3,
  clashPush: 0.5,
  recoverDuration: 0.35,
  /** Vurulan taraf bu süre hareketsiz kalır; saldırgan önce toparlanır. */
  hitStunDuration: 0.6,
  /** Boşa giden saldırının toparlanması; rakip bunu cezalandırabilir. */
  whiffRecoverDuration: 0.9,
  botThinkMin: 1,
  botThinkMax: 1.8,
  botAttackChance: 0.5,
  botRetreatChance: 0.2,
  /** Bot, menzile bu kadar girince yürümeyi bırakır (reach'in içinde). */
  botApproachMargin: 0.12,
  /** Rakibin boşa giden saldırısına tepki süresi. */
  botReactMin: 0.3,
  botReactMax: 0.45,
  /** Rakibin saldırı hazırlığını görüp geri çekilme olasılığı, tepki süresi ve süresi. */
  botDodgeChance: 0.7,
  botDodgeReactMin: 0.08,
  botDodgeReactMax: 0.14,
  botDodgeDuration: 0.4,
} as const;

/** Kayan nokta birikiminde sınırların bir adım kaymasını önler. */
export const EPSILON = 1e-9;
