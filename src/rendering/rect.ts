import { EcsComponent } from "../ecs/world";
import Vector2d from "../math/vector2d";

export class RectBuilder {
  private _dimensions: Vector2d = new Vector2d(1, 1);
  private _colour: string = "black";

  public dimensions(dimensions: Vector2d): this;
  public dimensions(width: number, height: number): this;
  public dimensions(
    dimensionsOrWidth: Vector2d | number,
    height?: number,
  ): this {
    if (dimensionsOrWidth instanceof Vector2d)
      this._dimensions = dimensionsOrWidth;
    else if (typeof height === "number")
      this._dimensions = new Vector2d(dimensionsOrWidth, height);
    // shouldn't ever happen
    else throw new TypeError();

    return this;
  }

  public colour(value: string): this {
    this._colour = value;

    return this;
  }

  public construct(): Rect {
    return new Rect(this._dimensions, this._colour);
  }
}

export default class Rect extends EcsComponent {
  public dimensions: Vector2d;
  public colour: string;

  constructor(dimensions: Vector2d, colour: string) {
    super();

    this.dimensions = dimensions;
    this.colour = colour;
  }
}
