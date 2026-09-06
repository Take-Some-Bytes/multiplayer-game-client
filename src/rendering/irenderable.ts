import type Viewport from "./viewport";

export default interface IRenderable {
  render(ctx: CanvasRenderingContext2D, camera: Viewport): void;
}
