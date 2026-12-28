declare namespace CentralState {
  interface FightSlice {
    status: Fight.State["status"];
    winner: Fight.State["winner"];
    /** Tam saniye (aşağı yuvarlanmış dövüş süresi). */
    time: number;
    playerHp: number;
    botHp: number;
    input: Fight.Input;
    reload: boolean;
  }

  interface State {
    fight?: FightSlice;
  }
}
