declare namespace Camera {
  interface State {
    centerX: number;
    centerY: number;
    /** Tasarım pikselinin ekran pikseli karşılığı (gövde ölçeği). */
    zoom: number;
    rotation: number;
    /** Darbe ve ölüm tepkisi hariç yumuşatılmış yakınlaşma. */
    baseZoom: number;
    /** Darbe yatması hariç yumuşatılmış dönüş (radyan). */
    baseRotation: number;
  }

  interface Feel {
    /** Vuruş / çarpışma yakınlaşması (oransal, çürür). */
    zoomPulse: number;
    /** En fazla ~3° yatma (radyan, çürür). */
    rotPulse: number;
    /** Ölüm ağır çekiminde ek yakınlaşma (oransal); hedefe yumuşakça yaklaşır. */
    deathZoom: number;
    deathTarget: number;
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
