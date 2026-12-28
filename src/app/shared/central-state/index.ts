import { createCentralState } from "./services/store";

if (typeof window !== "undefined") {
  window.centralState = createCentralState();
}
