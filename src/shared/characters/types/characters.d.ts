declare namespace Characters {
  type Kind = "player" | "bot";

  interface Palette {
    robe: number;
    hakama: number;
    sash: number;
    edge: number;
    skin: number;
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
  }

  interface SkeletonInput {
    phase: Fight.Phase;
    phaseTime: number;
    facing: -1 | 1;
    moving: boolean;
    timing: SkeletonTiming;
  }

  type Point = readonly [number, number];
}
