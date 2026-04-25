import type { QueryLanguage, QueryTarget } from "./types.js";

export interface QueryAdapterMetadata {
  /**
   * Unique adapter name.
   *
   * Example: `rsql-mongodb`.
   */
  name: string;

  /**
   * Source query language handled by the adapter.
   *
   * Example: `rsql`.
   */
  language: QueryLanguage;

  /**
   * Target query engine or database.
   *
   * Example: `mongodb`.
   */
  target: QueryTarget;

  /**
   * Adapter implementation version.
   */
  version: string;

  /**
   * Optional human-readable description.
   */
  description?: string;
}
