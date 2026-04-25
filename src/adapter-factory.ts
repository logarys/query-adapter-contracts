import type { QueryAdapter } from "./query-adapter.interface.js";

/**
 * Standard factory exported by every external adapter package.
 */
export type QueryAdapterFactory = () => QueryAdapter;

export interface QueryAdapterModule {
  createAdapter: QueryAdapterFactory;
}
