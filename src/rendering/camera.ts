import Vector2d from "../math/vector2d";
import type IRenderable from "./irenderable";
import Viewport from "./viewport";

export default class Camera {
  private _viewportDimensions: Vector2d;

  public constructor() {
    this._viewportDimensions = new Vector2d(8, 5);
  }

  public renderSceneTo(canvas: HTMLCanvasElement, scene: IRenderable[]): void {
    const ctx = canvas.getContext("2d");
    const viewport = new Viewport(canvas, this._viewportDimensions);

    if (ctx == null)
      throw new TypeError("Could not get rendering context from canvas");

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);

    scene.forEach((object) => {
      object.render(ctx, viewport);
    });

    ctx.restore();
  }
}
