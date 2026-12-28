declare namespace Fight {
  type Side = "player" | "bot";
  type Phase = "idle" | "move" | "attack" | "clash" | "hit" | "recover" | "dead";

  interface Input {
    /** Dünya yönü: -1 sol, 1 sağ. */
    move: -1 | 0 | 1;
    attack: boolean;
  }

  interface Fighter {
    x: number;
    hp: number;
    phase: Phase;
    /** Evreye girildiğinden beri geçen saniye. */
    phaseTime: number;
    /** Saldırının vuruş anı boşa geçtiyse true; toparlanma uzar. */
    whiffed: boolean;
  }

  interface State {
    status: "fighting" | "over";
    winner: Side | null;
    time: number;
    player: Fighter;
    bot: Fighter;
  }

  interface API {
    step(dt: number, input: Input): void;
    getState(): State;
    reload(): void;
  }

  interface Bot {
    decide(dt: number, state: State): Input;
    reset(): void;
  }

  interface Mount {
    onFrame(frameSeconds: number): void;
    destroy(): void;
    getState(): State;
  }
}
