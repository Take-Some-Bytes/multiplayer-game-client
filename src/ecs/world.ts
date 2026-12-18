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
  private _next: Entity = this.NULL_ENTITY;
  /**
   * The number of available entities to recycle
   */
  private _available: number = 0;
  private _components: SparseMap<SparseMap<EcsComponentData>> = new SparseMap();
  private _constructorsToComponents: Map<Constructor<EcsComponent>, Entity> =
    new Map();

  public get NULL_ENTITY(): Entity {
    return Entity.createNullEntity(this);
  }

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
    this._getComponentSparseMap(component).insert(entity, data);
  }

  public getComponent<C extends EcsComponent>(
    component: Constructor<C>,
    entity: Entity,
  ): C {
    try {
      return this._getComponentSparseMap(component).get(entity);
    } catch {
      throw new Error(`Entity does not have component ${component.name}`);
    }
  }

  public query<C extends EcsComponent>(
    query: [Constructor<C>],
    callback: (entity: Entity, component: C) => void,
  ): void;
  public query<C1 extends EcsComponent, C2 extends EcsComponent>(
    query: [Constructor<C1>, Constructor<C2>],
    callback: (entity: Entity, component1: C1, component2: C2) => void,
  ): void;
  public query(
    query: Constructor<EcsComponent>[],
    callback: (entity: Entity, ...components: EcsComponent[]) => void,
  ) {
    const componentSparseMaps = query.map(
      this._getComponentSparseMap.bind(this),
    );
    const shortest = componentSparseMaps.entries().reduce((prev, curr) => {
      return prev[1].size < curr[1].size ? prev : curr;
    });

    for (const [entity, component] of shortest[1].entries()) {
      const components = componentSparseMaps.map(
        (componentSparseMap, index) => {
          if (index === shortest[0]) return component;
          else return componentSparseMap.get(entity);
        },
      );

      callback(entity, ...components);
    }
  }

  private _getComponentSparseMap<C extends EcsComponent>(
    component: Constructor<C>,
  ): SparseMap<C> {
    const componentEntity = this._constructorsToComponents.get(component);
    if (!componentEntity)
      throw new Error("Invalid component: constructor not registered");

    return this._components.get(componentEntity) as SparseMap<C>;
  }
}
