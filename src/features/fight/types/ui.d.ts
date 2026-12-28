declare namespace FightUi {
  interface ButtonCircle {
    cx: number;
    cy: number;
    r: number;
  }

  interface ButtonRect {
    cx: number;
    cy: number;
    width: number;
    height: number;
  }

  interface ButtonLayout {
    /** Sol altta. */
    left: ButtonCircle;
    right: ButtonCircle;
    /** Sağ altta. */
    attack: ButtonCircle;
    /** Küçük yeniden başlat: üst ortada. */
    restart: ButtonCircle;
    /** Sonuç ekranındaki büyük yeniden başlat: ekranın ortasında. */
    resultRestart: ButtonRect;
    resultTitle: { x: number; y: number };
    /** Dövüşçülerin ayaklarının bastığı çizgi; düğmeler bunun altında kalır. */
    groundY: number;
  }

  interface HealthBarMetrics {
    pad: number;
    top: number;
    barW: number;
    barH: number;
    /** İsim yazılarının üst kenarı (barın altı). */
    labelY: number;
    labelSize: number;
  }

  interface Messages {
    playerLabel: string;
    botLabel: string;
    left: string;
    right: string;
    attack: string;
    restart: string;
    win: string;
    lose: string;
    keyboardHints: string;
  }

  interface KeyboardHints {
    container: import("pixi.js").Container;
    sync(screenWidth: number, screenHeight: number): void;
    destroy(): void;
  }

  interface Controls {
    container: import("pixi.js").Container;
    syncLayout(layout: ButtonLayout): void;
    destroy(): void;
  }

  interface ResultOverlay {
    container: import("pixi.js").Container;
    sync(
      visible: boolean,
      winner: Fight.Side | null,
      layout: ButtonLayout,
      messages: Messages,
      screen: { width: number; height: number },
    ): void;
    destroy(): void;
  }

  interface SceneMount {
    onFrame(dt: number): void;
    destroy(): void;
  }
}
