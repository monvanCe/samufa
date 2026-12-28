declare namespace Camera {
  interface State {
    centerX: number;
    centerY: number;
    zoom: number;
    rotation: number;
  }

  interface Input {
    viewWidth: number;
    viewHeight: number;
    playerX: number;
    botX: number;
    prev: State;
    dt: number;
  }
}
