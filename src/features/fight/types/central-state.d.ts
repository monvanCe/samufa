declare namespace CentralState {
  interface FightSlice {
    status: Fight.State["status"];
    winner: Fight.State["winner"];
    /** Tam saniye (aşağı yuvarlanmış dövüş süresi). */
    time: number;
    playerHp: number;
    botHp: number;
    input: {
      moveKeyboard: -1 | 0 | 1;
      movePointer: -1 | 0 | 1;
      attack: boolean;
    };
    reload: boolean;
  }

  interface State {
    fight?: FightSlice;
  }
}
