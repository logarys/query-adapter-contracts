import type {
  QueryAdapterFilter,
  QueryAdapterProjection,
  QueryAdapterSort,
} from "./types.js";

export interface QueryAdapterResult {
  /**
   * Target filter object.
   *
   * For a MongoDB adapter, this is the object passed to `collection.find(filter)`
   * or to an aggregation `$match` stage.
   */
  filter: QueryAdapterFilter;

  /**
   * Optional target sort object.
   */
  sort?: QueryAdapterSort;

  /**
   * Optional target projection object.
   */
  projection?: QueryAdapterProjection;

  /**
   * Optional result limit.
   */
  limit?: number;

  /**
   * Optional offset / skip value.
   */
  skip?: number;
}
