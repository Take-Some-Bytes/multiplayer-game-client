import Vector2d from "../../math/vector2d";
import { InvalidInputReadError, UnregisteredBindingError } from "../errors";
import { InputBinding } from "../inputsystem";

export enum Input4WayDirection {
  Up,
  Down,
  Right,
  Left,
}

/**
 * Input binding useful for "move"-type inputs: combines four buttons into a
 * single Vector2d value.
 *
 * Default keys for up, down, right, left are WSAD, respectively.
 */
export default class Input4WayCompositeBinding extends InputBinding {
  private _upKey: string = "w";
  private _downKey: string = "s";
  private _rightKey: string = "d";
  private _leftKey: string = "a";

  /**
   * Bind the specified direction to the specified key.
   */
  public bindDirection(direction: Input4WayDirection, key: string): this {
    switch (direction) {
      case Input4WayDirection.Up:
        this._upKey = key;
        break;
      case Input4WayDirection.Down:
        this._downKey = key;
        break;
      case Input4WayDirection.Right:
        this._rightKey = key;
        break;
      case Input4WayDirection.Left:
        this._leftKey = key;
        break;
    }

    return this;
  }

  public readVector2d(): Vector2d {
    if (this._inputSystem === null) {
      throw new UnregisteredBindingError();
    }

    const input = new Vector2d();
    const inputState = this._inputSystem.getInputState();

    if (inputState.keysPressed.has(this._upKey)) input.y += 1;
    if (inputState.keysPressed.has(this._downKey)) input.y -= 1;
    if (inputState.keysPressed.has(this._rightKey)) input.x += 1;
    if (inputState.keysPressed.has(this._leftKey)) input.x -= 1;

    return input;
  }

  public readNumber(): number {
    throw new InvalidInputReadError(
      "Cannot read number from 4-way composite binding",
    );
  }

  public isPressed(): boolean {
    if (this._inputSystem === null) {
      throw new UnregisteredBindingError();
    }

    const bindingKeys = new Set([
      this._upKey,
      this._downKey,
      this._rightKey,
      this._leftKey,
    ]);
    const keysPressed = this._inputSystem.getInputState().keysPressed;

    // if intersection gives set with size > 0, that means at least one of the
    // keys associated with this binding was pressed
    return keysPressed.intersection(bindingKeys).size > 0;
  }
}
