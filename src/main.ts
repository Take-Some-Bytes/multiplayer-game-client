import Game from "./game";

const canvas = document.getElementById("main-canvas");
if (canvas == null || !(canvas instanceof HTMLCanvasElement)) {
  throw new TypeError("Could not find main canvas");
}

canvas.width = 800;
canvas.height = 500;

new Game(canvas).run();
