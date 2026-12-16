import Vector2d from "../math/vector2d";
import type IRenderable from "./irenderable";
import Viewport from "./viewport";

export default class Camera {
  private _canvas: HTMLCanvasElement;
  private _renderingCtx: CanvasRenderingContext2D;
  private _viewport: Viewport;

  constructor(canvas: HTMLCanvasElement) {
    this._canvas = canvas;
    this._viewport = new Viewport(canvas, new Vector2d(8, 5));

    const ctx = canvas.getContext("2d");
    if (ctx === null)
      throw new TypeError("Could not get rendering context from canvas");

    this._renderingCtx = ctx;
  }

  public renderScene(scene: IRenderable[]): void {
    this._renderingCtx.save();
    this._renderingCtx.translate(
      this._canvas.width / 2,
      this._canvas.height / 2,
    );

    scene.forEach((object) => {
      object.render(this._renderingCtx, this._viewport);
    });

    this._renderingCtx.restore();
  }
}
