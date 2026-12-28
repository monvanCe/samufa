declare namespace Characters {
  type Kind = "player" | "bot";

  interface Palette {
    robe: number;
    hakama: number;
    sash: number;
    edge: number;
    skin: number;
    /** Altın süs, zırh çizgisi, boynuz. */
    trim: number;
    /** Zırh plakası. */
    armor: number;
    /** Etek plakası ve boyunluk. */
    armorDark: number;
    /** Kimono deseni (bot). */
    pattern: number;
    /** Miğfer kasesi veya şapka. */
    headgear: number;
    /** Bacak sargısı bantları. */
    wrap: number;
    /** Pelerin (bot). */
    cape: number;
  }

  interface Definition {
    kind: Kind;
    palette: Palette;
  }

  interface PoseParams {
    crouch: number;
    lean: number;
    swordAngle: number;
    handX: number;
    handY: number;
    frontFootX: number;
    frontFootY: number;
    backFootX: number;
    backFootY: number;
    spin: number;
  }

  interface SkeletonTiming {
    hitTime: number;
    clashDuration: number;
    recoverDuration: number;
    whiffRecoverDuration: number;
    hitStunDuration: number;
  }

  interface SkeletonInput {
    phase: Fight.Phase;
    phaseTime: number;
    facing: -1 | 1;
    moving: boolean;
    /** Boşa giden saldırının toparlanması mı (recover fazında). */
    whiffed?: boolean;
    timing: SkeletonTiming;
  }

  type Point = readonly [number, number];

  interface RigInput {
    x: number;
    baseY: number;
    scale: number;
    facing: -1 | 1;
    pose: PoseParams;
  }

  interface RigLeg {
    hip: Point;
    knee: Point;
    /** Bilek: baldır buraya biter. */
    ankle: Point;
    /** Yerle temas noktası (taban). */
    foot: Point;
  }

  interface Rig {
    hip: Point;
    shoulder: Point;
    head: Point;
    /** Ön el (kabzanın önü). */
    hand: Point;
    elbow: Point;
    /** Arka kol kökü, ön kol kökü. */
    armRoots: readonly [Point, Point];
    /** Arka el (kabzanın ucu). */
    rearHand: Point;
    rearElbow: Point;
    dir: Point;
    /** Bıçağın kabza tarafındaki başlangıcı (tsuba). */
    base: Point;
    tip: Point;
    /** Kabzanın arka ucu. */
    pommel: Point;
    /** Arka bacak, ön bacak. */
    legs: readonly [RigLeg, RigLeg];
    /** Sol omuz, sağ omuz, sağ kalça, sol kalça. */
    torso: readonly [Point, Point, Point, Point];
    groundY: number;
  }

  interface DrawInput {
    graphics: import("pixi.js").Graphics;
    /** Kılıç ayrı katmanda çizilir; rakibin gövdesi kılıcı örtmesin. */
    bladeGraphics: import("pixi.js").Graphics;
    screenX: number;
    baseY: number;
    pixelScale: number;
    facing: -1 | 1;
    fighter: Fight.Fighter;
    moving: boolean;
    timing: SkeletonTiming;
    definition: Definition;
    /** İsabet sonrası kısa beyaz parlama (0–1). */
    hitFlash?: number;
  }
}
