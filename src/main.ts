import Vector2d from "./math/vector2d";
import Camera from "./rendering/camera";
import type IRenderable from "./rendering/irenderable";
import type Viewport from "./rendering/viewport";

class Square implements IRenderable {
  private _position: Vector2d;
  private _dimensions: Vector2d;

  public constructor(position: Vector2d, dimensions: Vector2d) {
    this._position = position;
    this._dimensions = dimensions;
  }

  public render(ctx: CanvasRenderingContext2D, viewport: Viewport): void {
    const canvasPosition = viewport.worldToCanvasCoords(this._position);
    const canvasDimensions = viewport.worldToCanvasDimensions(this._dimensions);

    ctx.fillStyle = "black";
    // fill a rectangle centred on canvasPosition
    ctx.fillRect(
      canvasPosition.x - canvasDimensions.x / 2,
      canvasPosition.y - canvasDimensions.y / 2,
      canvasDimensions.x,
      canvasDimensions.y,
    );
  }
}

const camera = new Camera();
const square = new Square(new Vector2d(0, 0), new Vector2d(1, 1));

const canvas = document.getElementById("main-canvas");
if (canvas == null || !(canvas instanceof HTMLCanvasElement)) {
  throw new TypeError("Could not find main canvas");
}

canvas.width = 800;
canvas.height = 500;

camera.renderSceneTo(canvas, [square]);
