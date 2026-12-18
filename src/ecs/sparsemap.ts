import type Entity from "./entity";

const NULL_INDEX = Number.MAX_SAFE_INTEGER;

function swapElements<T>(array: T[], index1: number, index2: number) {
  const temp = array[index1];
  array[index1] = array[index2];
  array[index2] = temp;
}

/**
 * A collection type using a sparse and dense array to try to make lookup and
 * storage of non-consecutive entity-value pairs more efficient.
 */
export default class SparseMap<T> {
  /**
   * Lookups give an index in the dense array or NULL_INDEX.
   */
  private _sparse: number[] = [];
  /**
   * Lookups give a tuple with (1) the index in the sparse array and
   * (2) the value.
   */
  private _dense: [Entity, T][] = [];

  public get size(): number {
    return this._dense.length;
  }

  /**
   * Check whether the specified entity is in this sparse map.
   */
  public has(entity: Entity): boolean {
    return (
      entity.index() < this._sparse.length &&
      this._sparse[entity.index()] !== NULL_INDEX
    );
  }

  /**
   * Get the element related to the specified entity from this sparse map.
   *
   * Throws an error if the entity is not found in this sparse map.
   */
  public get(entity: Entity): T {
    if (
      entity.index() >= this._sparse.length ||
      this._sparse[entity.index()] === NULL_INDEX
    )
      throw new Error("Entity is not in this sparse map");

    return this._dense[this._sparse[entity.index()]][1];
  }

  /**
   * Insert an element into this sparse map related to the specified entity.
   *
   * This will overwrite any existing values.
   */
  public insert(entity: Entity, value: T) {
    if (entity.index() < this._sparse.length) {
      // case 1: no growth of sparse array needed
      // check whether an element already exists at said index
      const denseIndex = this._sparse[entity.index()];
      if (denseIndex === NULL_INDEX) {
        // not being used, push onto dense array directly
        this._sparse[entity.index()] = this._dense.length;
        this._dense.push([entity, value]);
      } else {
        // being used, replace the element currently there
        this._dense[this._sparse[entity.index()]] = [entity, value];
      }
    } else {
      // case 2: growth of sparse array needed
      this._sparse.push(
        ...new Array(entity.index() - this._sparse.length + 1).fill(NULL_INDEX),
      );
      this._sparse[entity.index()] = this._dense.length;
      this._dense.push([entity, value]);
    }
  }

  /**
   * Delete the element related to the specified entity.
   *
   * Returns true if successful, false otherwise.
   */
  public delete(entity: Entity): boolean {
    if (!this.has(entity)) return false;

    if (this._sparse[entity.index()] !== this._dense.length - 1) {
      // element is not at the end of the dense array
      // this is no good so do a swap
      const lastInDense = this._dense[this._dense.length - 1];

      swapElements(
        this._dense,
        this._sparse[entity.index()],
        this._dense.length - 1,
      );
      swapElements(this._sparse, entity.index(), lastInDense[0].index());
    }

    // remove last element of dense to delete
    this._dense.pop();
    this._sparse[entity.index()] = NULL_INDEX;
    return true;
  }

  public entries() {
    return this._dense.values();
  }
}
