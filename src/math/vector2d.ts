export default class Vector2d {
  public x: number;
  public y: number;

  constructor();
  constructor(x: number, y: number);
  constructor(x: number = 0, y: number = 0) {
    this.x = x;
    this.y = y;
  }

  public static zero(): Vector2d {
    return new Vector2d();
  }
}
