import EcsWorld from "./ecs/world";
import Position2d from "./position2d";
import Camera from "./rendering/camera";
import Rect, { RectBuilder } from "./rendering/rect";

const world = new EcsWorld();

world.component(Rect);
world.component(Position2d);
// add a rect
world
  .entity()
  .add(new RectBuilder().dimensions(1, 1).construct())
  .add(new Position2d(0, 0));

const canvas = document.getElementById("main-canvas");
if (canvas == null || !(canvas instanceof HTMLCanvasElement)) {
  throw new TypeError("Could not find main canvas");
}

canvas.width = 800;
canvas.height = 500;

const camera = new Camera(canvas);

function render() {
  world.query([Rect, Position2d], camera.renderRect.bind(camera));
}

function main() {
  render();

  window.requestAnimationFrame(main);
}

main();
