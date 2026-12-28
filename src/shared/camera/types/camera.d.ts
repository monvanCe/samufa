declare namespace Camera {
  interface State {
    centerX: number;
    centerY: number;
    /** Tasarım pikselinin ekran pikseli karşılığı (gövde ölçeği). */
    zoom: number;
    rotation: number;
  }

  interface Input {
    viewWidth: number;
    viewHeight: number;
    playerX: number;
    botX: number;
    /** Bir dünya biriminin tasarım pikseli karşılığı. */
    pxPerUnit: number;
    prev: State;
    dt: number;
  }
}
