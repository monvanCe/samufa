declare namespace CentralState {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface State {}

  type Listener = (state: State) => void;

  interface API {
    getState(): State;
    setState(partial: DeepPartial<State>): void;
    subscribe(listener: Listener): () => void;
  }
}

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Record<string, unknown> ? DeepPartial<T[K]> : T[K];
};

interface Window {
  centralState: CentralState.API;
}
