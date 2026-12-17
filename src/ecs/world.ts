import Entity from "./entity";
import SparseMap from "./sparsemap";

export abstract class EcsComponent {}

// biome-ignore lint/suspicious/noExplicitAny: allow most generic constructor possible
export type Constructor<C> = new (...args: any[]) => C;
type EcsComponentData = EcsComponent | null;

export default class EcsWorld {
  private _entities: Entity[] = [];
  /**
   * The next entity to recycle
   */
  private _next: Entity = Entity.createNullEntity(this);
  /**
   * The number of available entities to recycle
   */
  private _available: number = 0;
  private _components: SparseMap<SparseMap<EcsComponentData>> = new SparseMap();
  private _constructorsToComponents: Map<Constructor<EcsComponent>, Entity> =
    new Map();

  public entity(): Entity {
    if (this._available > 0) {
      // pop from implicit linked list of invalid entities
      const entity = this._next;

      this._next = this._entities[entity.index()];
      this._entities[entity.index()] = entity;
      this._available--;

      return entity;
    }

    // create a completely new entity for the caller
    this._entities.push(Entity.fromIndex(this._entities.length, this));

    return this._entities[this._entities.length - 1];
  }

  public component(component: Constructor<EcsComponent>): Entity {
    const componentEntity = this.entity();
    this._components.insert(componentEntity, new SparseMap());
    this._constructorsToComponents.set(component, componentEntity);

    return componentEntity;
  }

  public destroy(entity: Entity) {
    this._entities[entity.index()] = this._next;
    this._next = entity.withIncrementedVersion();
    this._available++;
  }

  public addComponent<C extends EcsComponent>(
    component: Constructor<C>,
    entity: Entity,
    data: C,
  ) {
    const componentEntity = this._constructorsToComponents.get(component);
    if (!componentEntity)
      throw new Error("Invalid component: constructor not registered");

    const componentSparseMap = this._components.get(componentEntity);
    if (!componentSparseMap)
      throw new Error("Invalid component: sparse map does not exist");

    componentSparseMap.insert(entity, data);
  }

  public query<C extends EcsComponent>(
    query: [Constructor<C>],
    callback: (entity: Entity, component: C) => void,
  ) {
    const componentEntity = this._constructorsToComponents.get(query[0]);
    if (!componentEntity)
      throw new Error("Invalid component: constructor not registered");

    const componentSparseMap = this._components.get(componentEntity);
    if (!componentSparseMap)
      throw new Error("Invalid component: sparse map does not exist");

    for (const [entity, componentData] of componentSparseMap.entries()) {
      callback(entity, componentData as C);
    }
  }
}
