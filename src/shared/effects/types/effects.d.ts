declare namespace Effects {
  interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    hue: number;
    sat: number;
  }

  interface Ring {
    x: number;
    y: number;
    r: number;
    life: number;
  }

  interface TrailPoint {
    x: number;
    y: number;
    life: number;
  }

  interface Trails {
    player: TrailPoint[];
    bot: TrailPoint[];
    playerHead: number;
    botHead: number;
  }

  interface World {
    particles: Particle[];
    rings: Ring[];
    trails: Trails;
    /** Sarı parlama şiddeti (0–1). */
    flash: number;
    /** Ekran sarsıntısı (piksel). */
    shake: number;
    rng: () => number;
  }

  type BurstKind = "clash" | "hit";

  interface DrawInput {
    graphics: import("pixi.js").Graphics;
    world: World;
    pixelScale: number;
  }
}
