import type Entity from "../ecs/entity";
import Vector2d from "../math/vector2d";
import type Position2d from "../position2d";
import type Rect from "./rect";
import Viewport from "./viewport";

export default class Camera {
  private _canvas: HTMLCanvasElement;
  private _renderingCtx: CanvasRenderingContext2D;
  private _viewport: Viewport;

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (ctx === null)
      throw new TypeError("Could not get rendering context from canvas");

    this._canvas = canvas;
    this._renderingCtx = ctx;
    this._viewport = new Viewport(canvas, new Vector2d(8, 5));
  }

  public newRender() {
    this._renderingCtx.clearRect(0, 0, this._canvas.width, this._canvas.height);
  }

  public renderRect(_: Entity, rect: Rect, position: Position2d) {
    const canvasPosition = this._viewport.worldToCanvasCoords(position.value);
    const canvasDimensions = this._viewport.worldToCanvasDimensions(
      rect.dimensions,
    );

    this._renderingCtx.fillStyle = rect.colour;
    // fill a rectangle centred on canvasPosition
    this._renderingCtx.fillRect(
      canvasPosition.x - canvasDimensions.x / 2,
      canvasPosition.y - canvasDimensions.y / 2,
      canvasDimensions.x,
      canvasDimensions.y,
    );
  }
}
