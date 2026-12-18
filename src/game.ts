import type Entity from "./ecs/entity";
import EcsWorld from "./ecs/world";
import Input4WayCompositeBinding from "./input/binding/4waycomposite";
import InputSystem from "./input/inputsystem";
import Vector2d from "./math/vector2d";
import Velocity2d from "./physics/velocity2d";
import Position2d from "./position2d";
import Camera from "./rendering/camera";
import Rect, { RectBuilder } from "./rendering/rect";

const PLAYER_SPEED = 2;

export default class Game {
  private _world: EcsWorld = new EcsWorld();
  private _camera: Camera;
  private _inputSystem: InputSystem = new InputSystem();

  private _player: Entity = this._world.NULL_ENTITY;

  private _lastUpdateTime: number = 0;

  constructor(canvas: HTMLCanvasElement) {
    this._camera = new Camera(canvas);
  }

  private _init() {
    this._world.component(Rect);
    this._world.component(Position2d);
    this._world.component(Velocity2d);

    this._player = this._world
      .entity()
      .add(new RectBuilder().dimensions(1, 1).colour("blue").construct())
      .add(new Position2d(0, 0))
      .add(new Velocity2d());

    // also add another rect for reference
    this._world
      .entity()
      .add(new RectBuilder().dimensions(2, 2).colour("red").construct())
      .add(new Position2d(1, 1));

    // and another one that's just moving at constant speed
    this._world
      .entity()
      .add(new RectBuilder().dimensions(0.5, 0.5).colour("black").construct())
      .add(new Position2d(-4, 0))
      .add(new Velocity2d(new Vector2d(1, 0)));

    this._inputSystem.registerInputBinding(
      new Input4WayCompositeBinding("move"),
    );
  }

  private _update(dt: number) {
    this._processInput();
    this._processPhysics(dt);
    this._render();
  }

  private _processInput() {
    this._player.get(Velocity2d).value = this._inputSystem
      .getBinding("move")
      .readVector2d()
      .scale(PLAYER_SPEED);
  }

  private _processPhysics(dt: number) {
    this._world.query([Position2d, Velocity2d], (_, position, velocity) => {
      position.value = position.value.add(velocity.value.scale(dt));
    });
  }

  private _render() {
    this._camera.newRender();

    this._world.query(
      [Rect, Position2d],
      this._camera.renderRect.bind(this._camera),
    );
  }

  public run() {
    this._init();

    this._lastUpdateTime = Date.now();

    const doUpdate = () => {
      const timeNow = Date.now();
      const dt = timeNow - this._lastUpdateTime;
      this._lastUpdateTime = timeNow;

      this._update(dt/1000);

      window.requestAnimationFrame(doUpdate.bind(this));
    };

    doUpdate();
  }
}
