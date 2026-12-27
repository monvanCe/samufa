import { Application } from "pixi.js";

const app = new Application();
await app.init({ resizeTo: window, background: "#07080f", antialias: true });
document.body.appendChild(app.canvas);
