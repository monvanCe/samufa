declare namespace Effects {
  type Vec = readonly [number, number];

  /** Kılıcın kabza tarafı (base) ve ucu (tip); katman pikseli. */
  interface Segment {
    base: Vec;
    tip: Vec;
  }

  type Side = "player" | "bot";

  interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    /** Doğuştaki ömür (saniye); renk geçişi için. */
    maxLife: number;
    hue: number;
  }

  interface Ring {
    x: number;
    y: number;
    r: number;
    life: number;
  }

  type GlowKind = "core" | "halo" | "victim";

  /** Yumuşak ışık lekesi; tek radyal dokudan çizilir. */
  interface Glow {
    x: number;
    y: number;
    /** Piksel yarıçapı. */
    radius: number;
    /** 1 → 0. */
    life: number;
    /** Saniye başına sönme hızı. */
    decay: number;
    tint: number;
  }

  interface TrailSample {
    base: Vec;
    tip: Vec;
    life: number;
    /** Yeni vuruşun ilk örneği; önceki vuruşla birleştirilmez. */
    start: boolean;
  }

  interface Trail {
    samples: TrailSample[];
    head: number;
    /** Son örneklenen kılıç konumu; vuruş dışında null. */
    prev: Segment | null;
    active: boolean;
  }

  interface Trails {
    player: Trail;
    bot: Trail;
  }

  /** Atılış hız çizgisi: arkada kısa yatay çizgi. */
  interface Streak {
    x: number;
    y: number;
    len: number;
    /** Hareketin tersi yön: -1 sola, 1 sağa uzar. */
    dir: -1 | 1;
    life: number;
  }

  /** Atılışta bırakılan hafif gölge görüntü. */
  interface Ghost {
    shoulder: Vec;
    hip: Vec;
    foot: Vec;
    life: number;
    tint: number;
    width: number;
  }

  interface World {
    particles: Particle[];
    rings: Ring[];
    glows: Glow[];
    streaks: Streak[];
    ghosts: Ghost[];
    trails: Trails;
    /** Ekran sarsıntısı (piksel). */
    shake: number;
    blurTimer: { player: number; bot: number };
    rng: () => number;
  }

  type BurstKind = "clash" | "hit";

  /** Kıvılcım ve izlerin çizim/güncelleme ölçüsü. */
  interface ViewMetrics {
    /** Tasarım pikselinin katman pikseli karşılığı. */
    scale: number;
    /** Katmandaki zemin Y'si. */
    groundY: number;
  }

  interface BlurInput {
    side: Side;
    shoulder: Vec;
    hip: Vec;
    foot: Vec;
    facing: -1 | 1;
    tint: number;
    scale: number;
  }
}
