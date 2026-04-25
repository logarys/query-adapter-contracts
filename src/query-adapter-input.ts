import type { QueryAdapterOptions } from "./query-adapter-options.js";

export interface QueryAdapterInput {
  /**
   * Raw query in the source language.
   */
  query: string;

  /**
   * Optional conversion settings.
   */
  options?: QueryAdapterOptions;
}
