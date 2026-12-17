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

  public index(): number {
    return Number(BigInt.asUintN(32, (this._id & INDEX_MASK) >> INDEX_OFFSET));
  }

  public version(): number {
    return Number(
      BigInt.asUintN(16, (this._id & VERSION_MASK) >> VERSION_OFFSET),
    );
  }

  public withIncrementedVersion(): Entity {
    return Entity._fromIndexAndVersion(
      this.index(),
      this.version() + 1,
      this._world,
    );
  }

  public equals(other: Entity): boolean {
    return this._id === other._id;
  }

  public add<C extends EcsComponent>(componentData: C): this {
    this._world.addComponent(
      componentData.constructor as Constructor<C>,
      this,
      componentData,
    );

    return this;
  }

  public static createNullEntity(world: EcsWorld): Entity {
    return new Entity(0n, world);
  }

  public static fromIndex(index: number, world: EcsWorld): Entity {
    return Entity._fromIndexAndVersion(index, 1, world);
  }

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
