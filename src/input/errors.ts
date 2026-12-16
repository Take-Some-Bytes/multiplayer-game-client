/**
 * Base class for input system errors.
 */
export class InputSystemError extends Error {
  public name = "InputSystemError";
}

/**
 * An error that occurs when there is a mismatch between what an input binding
 * can provide and the input request made to it. For example, this would be
 * thrown if the user tried to call readNumber() on a 4-way composite binding.
 */
export class InvalidInputReadError extends InputSystemError {
  public name = "InvalidInputReadError";
}

/**
 * An error that occurs when the user tries to read input from a binding that
 * has not been registered with the input system.
 */
export class UnregisteredBindingError extends InputSystemError {
  public name = "UnregisteredBindingError";
}
