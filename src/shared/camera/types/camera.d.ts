declare namespace Camera {
  interface State {
    centerX: number;
    centerY: number;
    /** Tasarım pikselinin ekran pikseli karşılığı (gövde ölçeği). */
    zoom: number;
    rotation: number;
  }

  interface Feel {
    /** Vuruş / çarpışma yakınlaşması (çürür). */
    zoomPulse: number;
    /** En fazla ~3° yatma (radyan). */
    rotPulse: number;
    /** Ölüm ağır çekiminde ek yakınlaşma. */
    deathZoom: number;
  }

  interface Input {
    viewWidth: number;
    viewHeight: number;
    playerX: number;
    botX: number;
    playerPhase: Fight.Phase;
    botPhase: Fight.Phase;
    /** Bir dünya biriminin tasarım pikseli karşılığı. */
    pxPerUnit: number;
    prev: State;
    dt: number;
    feel: Feel;
    reducedMotion: boolean;
  }

  type ReactionKind = "clash" | "hit" | "death" | "approach";
}
