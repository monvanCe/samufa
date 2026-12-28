import { deepMerge } from "./deepMerge";

const INITIAL_STATE: CentralState.State = { version: 1 };

export function createCentralState(): CentralState.API {
  let state: CentralState.State = { ...INITIAL_STATE };
  const listeners = new Set<CentralState.Listener>();

  function notify(): void {
    for (const listener of listeners) {
      listener(state);
    }
  }

  return {
    getState(): CentralState.State {
      return state;
    },

    setState(partial: DeepPartial<CentralState.State>): void {
      state = deepMerge(
        state as unknown as Record<string, unknown>,
        partial as Record<string, unknown>,
      ) as unknown as CentralState.State;
      notify();
    },

    subscribe(listener: CentralState.Listener): () => void {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
