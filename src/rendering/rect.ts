import { EcsComponent } from "../ecs/world";
import type Vector2d from "../math/vector2d";

export default class Rect extends EcsComponent {
  public position: Vector2d;
  public dimensions: Vector2d;

  constructor(position: Vector2d, dimensions: Vector2d) {
    super();

    this.position = position;
    this.dimensions = dimensions;
  }
}
