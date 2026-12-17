import EcsWorld from "./ecs/world";
import Vector2d from "./math/vector2d";
import Camera from "./rendering/camera";
import Rect from "./rendering/rect";

const world = new EcsWorld();

world.component(Rect);
// add a rect
world.entity().add(new Rect(new Vector2d(0, 0), new Vector2d(5, 5)));

const canvas = document.getElementById("main-canvas");
if (canvas == null || !(canvas instanceof HTMLCanvasElement)) {
  throw new TypeError("Could not find main canvas");
}

canvas.width = 800;
canvas.height = 500;

const camera = new Camera(canvas);

world.query([Rect], camera.renderRect.bind(camera));
