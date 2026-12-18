import type Vector2d from "../math/vector2d";

export interface InputState {
  keysPressed: Set<string>;
}

export abstract class InputBinding {
  protected _name: string;
  protected _inputSystem: InputSystem | null = null;

  constructor(name: string) {
    this._name = name;
  }

  public get name(): string {
    return this._name;
  }

  public setInputSystem(inputSystem: InputSystem) {
    this._inputSystem = inputSystem;
  }

  public abstract readVector2d(): Vector2d;
  public abstract readNumber(): number;
  public abstract isPressed(): boolean;
}

export default class InputSystem {
  private _keysPressed: Set<string> = new Set();
  private _bindings: Map<string, InputBinding> = new Map();

  constructor() {
    this._attachEventListeners();
  }

  public registerInputBinding(binding: InputBinding) {
    binding.setInputSystem(this);

    this._bindings.set(binding.name, binding);
  }

  public getInputState(): InputState {
    // I don't trust you and I'm going to make a copy of everything
    return {
      keysPressed: new Set(this._keysPressed),
    };
  }

  public getBinding(name: string) {
    const bindingMaybe = this._bindings.get(name);
    if (!bindingMaybe)
      throw new Error(`Input binding ${name} is not registered`);

    return bindingMaybe;
  }

  private _attachEventListeners() {
    document.addEventListener("keydown", (e) => {
      this._keysPressed.add(e.key.toLowerCase());
    });
    document.addEventListener("keyup", (e) => {
      this._keysPressed.delete(e.key.toLowerCase());
    });
  }
}
