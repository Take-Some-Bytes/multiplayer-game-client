import { EcsComponent } from "../ecs/world";
import Vector2d from "../math/vector2d";

export default class Rect extends EcsComponent {
  public dimensions: Vector2d;

  constructor(dimensions: Vector2d);
  constructor(width: number, height: number);
  constructor(dimensionsOrWidth: Vector2d | number, height?: number) {
    super();

    if (dimensionsOrWidth instanceof Vector2d)
      this.dimensions = dimensionsOrWidth;
    else if (typeof height === "number")
      this.dimensions = new Vector2d(dimensionsOrWidth, height);
    // shouldn't ever happen
    else throw new TypeError();
  }
}
