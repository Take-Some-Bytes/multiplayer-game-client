import Vector2d from "../math/vector2d";

export default class Viewport {
  private _canvas: HTMLCanvasElement;
  private _dimensions: Vector2d;
  private _position: Vector2d;

  constructor(canvas: HTMLCanvasElement, dimensions: Vector2d) {
    this._canvas = canvas;
    this._dimensions = dimensions;
    this._position = Vector2d.zero();
  }

  public worldToCanvasCoords(worldCoords: Vector2d): Vector2d {
    // start at centre of canvas (width/2, height/2)
    // offset of world object in relation to viewport => worldCoords - this._position
    // multiply by how large each world unit is on the canvas (canvas.width / dimensions.x, canvas.height / dimensions.y)
    return new Vector2d(
      this._canvas.width / 2 +
        (worldCoords.x - this._position.x) *
          (this._canvas.width / this._dimensions.x),
      this._canvas.height / 2 +
        // the canvas treats down as positive, while the viewport treats up as
        // positive, so must flip this
        -(worldCoords.y - this._position.y) *
          (this._canvas.height / this._dimensions.y),
    );
  }

  public worldToCanvasDimensions(worldDimensions: Vector2d): Vector2d {
    // multiply by how large each world unit is on the canvas
    return new Vector2d(
      worldDimensions.x * (this._canvas.width / this._dimensions.x),
      worldDimensions.y * (this._canvas.height / this._dimensions.y),
    );
  }
}
