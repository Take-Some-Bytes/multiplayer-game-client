import type Entity from "../ecs/entity";
import Vector2d from "../math/vector2d";
import type Rect from "./rect";
import Viewport from "./viewport";

export default class Camera {
  private _renderingCtx: CanvasRenderingContext2D;
  private _viewport: Viewport;

  constructor(canvas: HTMLCanvasElement) {
    this._viewport = new Viewport(canvas, new Vector2d(8, 5));

    const ctx = canvas.getContext("2d");
    if (ctx === null)
      throw new TypeError("Could not get rendering context from canvas");

    this._renderingCtx = ctx;
  }

  public renderRect(_: Entity, rect: Rect) {
    const canvasPosition = this._viewport.worldToCanvasCoords(rect.position);
    const canvasDimensions = this._viewport.worldToCanvasDimensions(
      rect.dimensions,
    );

    console.debug(rect);

    this._renderingCtx.fillStyle = "black";
    // fill a rectangle centred on canvasPosition
    this._renderingCtx.fillRect(
      canvasPosition.x - canvasDimensions.x / 2,
      canvasPosition.y - canvasDimensions.y / 2,
      canvasDimensions.x,
      canvasDimensions.y,
    );

    console.debug({
      position: new Vector2d(
        canvasPosition.x - canvasDimensions.x / 2,
        canvasPosition.y - canvasDimensions.y / 2,
      ),
      dimensions: new Vector2d(canvasDimensions.x, canvasDimensions.y),
    });
  }
}
