import type EcsWorld from "./world";
import type { Constructor, EcsComponent } from "./world";

const INDEX_MASK = 0x0000ffffffffn;
const VERSION_MASK = 0xffff00000000n;
const INDEX_OFFSET = 0n;
const VERSION_OFFSET = 32n;

/**
 * Class to make working with entities a bit easier and more opaque.
 */
export default class Entity {
  /**
   *
   * Structure of an entity ID:
   *
   * ```
   * | Index      | Version    | Dead    |
   * -------------------------------------
   * | Lo 32 bits | Hi 16 bits | 16 bits |
   * -------------------------------------
   * ```
   */
  private readonly _id: bigint;
  private _world: EcsWorld;

  private constructor(id: bigint, world: EcsWorld) {
    this._id = id;
    this._world = world;
  }

  public equals(other: Entity): boolean {
    return this._id === other._id;
  }

  /**
   * Add some component data to this entity.
   *
   * The component must have been previously registered with the EcsWorld.
   */
  public add<C extends EcsComponent>(componentData: C): this {
    this._world.addComponent(
      componentData.constructor as Constructor<C>,
      this,
      componentData,
    );

    return this;
  }

  public get<C extends EcsComponent>(component: Constructor<C>): C {
    return this._world.getComponent(component, this);
  }

  public toString(): string {
    return `Entity (index = ${this.index()}, version = ${this.version()})`;
  }

  /**
   * Get the index part of this entity.
   *
   * For internal use as the index for sparse maps of components.
   */
  public index(): number {
    return Number(BigInt.asUintN(32, (this._id & INDEX_MASK) >> INDEX_OFFSET));
  }

  /**
   * Get the version part of this entity.
   *
   * For internal so that recycled entity indices can be reused without being
   * conflated for a previously destroyed entity. If this is zero, the entity
   * is NULL.
   */
  public version(): number {
    return Number(
      BigInt.asUintN(16, (this._id & VERSION_MASK) >> VERSION_OFFSET),
    );
  }

  /**
   * Creates a new entity with the same index but an incremented version.
   *
   * For internal use when recycling an entity.
   */
  public withIncrementedVersion(): Entity {
    return Entity._fromIndexAndVersion(
      this.index(),
      this.version() + 1,
      this._world,
    );
  }

  /**
   * Create the representation of a null entity for the specified EcsWorld.
   *
   * For internal use. The entity class keeps a reference to an EcsWorld to
   * provide convenience methods to the user, so even a null entity must have
   * a valid reference to an EcsWorld instance.
   */
  public static createNullEntity(world: EcsWorld): Entity {
    return new Entity(0n, world);
  }

  /**
   * Create an entity ID from the specified index with a version of 1.
   *
   * For internal use. See above for why this method takes an EcsWorld instance.
   */
  public static fromIndex(index: number, world: EcsWorld): Entity {
    return Entity._fromIndexAndVersion(index, 1, world);
  }

  /**
   * Create an entity ID from the specified index and version.
   *
   * See `createNullEntity()` for why this method takes an EcsWorld instance.
   */
  private static _fromIndexAndVersion(
    index: number,
    version: number,
    world: EcsWorld,
  ): Entity {
    return new Entity(
      BigInt(index) + (BigInt(version) << VERSION_OFFSET),
      world,
    );
  }
}
