import { Application } from "pixi.js";
import "@app-shared/central-state";
import { mountFight, mountFightScene } from "@features/fight";
import { attachFightKeyboard } from "./fight-keyboard";

const app = new Application();
await app.init({ resizeTo: window, background: "#07080f", antialias: true });
document.body.appendChild(app.canvas);

const fightMount = mountFight(window.centralState, 1);
const fightScene = mountFightScene(app, window.centralState, fightMount);
const detachKeyboard = attachFightKeyboard(window.centralState);

const onResize = (): void => {
  fightScene.onResize();
};
window.addEventListener("resize", onResize);

app.ticker.add((ticker) => {
  const dt = ticker.deltaMS / 1000;
  fightMount.onFrame(dt);
  fightScene.onFrame(dt);
});

window.addEventListener("beforeunload", () => {
  window.removeEventListener("resize", onResize);
  detachKeyboard();
  fightScene.destroy();
  fightMount.destroy();
});
