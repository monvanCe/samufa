import { createCentralState } from "./services/store";

export { createCentralState };

if (typeof window !== "undefined") {
  window.centralState = createCentralState();
}
