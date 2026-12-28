import { Application } from "pixi.js";
import "@app-shared/central-state";

const app = new Application();
await app.init({ resizeTo: window, background: "#07080f", antialias: true });
document.body.appendChild(app.canvas);
