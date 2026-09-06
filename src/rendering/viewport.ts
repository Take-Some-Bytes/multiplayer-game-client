import Vector2d from "../math/vector2d";

export default class Viewport {
  private _canvas: HTMLCanvasElement;
  private _viewportDimensions: Vector2d;

  public constructor(canvas: HTMLCanvasElement, viewportDimensions: Vector2d) {
    this._canvas = canvas;
    this._viewportDimensions = viewportDimensions;
  }

  public get worldToCanvasWidthScale(): number {
    return this._canvas.width / this._viewportDimensions.x;
  }

  public get worldToCanvasHeightcale(): number {
    return this._canvas.height / this._viewportDimensions.y;
  }

  public worldToCanvasCoords(worldCoords: Vector2d): Vector2d {
    return new Vector2d(
      worldCoords.x * this.worldToCanvasWidthScale,
      worldCoords.y * this.worldToCanvasHeightcale,
    );
  }

  public worldToCanvasDimensions(worldDimensions: Vector2d) {
    return new Vector2d(
      worldDimensions.x * this.worldToCanvasWidthScale,
      worldDimensions.y * this.worldToCanvasHeightcale,
    );
  }
}
