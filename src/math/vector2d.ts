export default class Vector2d {
  public x: number;
  public y: number;

  constructor();
  constructor(x: number, y: number);
  constructor(x: number = 0, y: number = 0) {
    this.x = x;
    this.y = y;
  }

  public scale(scalar: number): Vector2d {
    return new Vector2d(this.x * scalar, this.y * scalar);
  }

  public add(other: Vector2d): Vector2d {
    return new Vector2d(this.x + other.x, this.y + other.y);
  }

  public toString(): string {
    return `Vector2d (${this.x}, ${this.y})`;
  }

  public static zero(): Vector2d {
    return new Vector2d();
  }
}
