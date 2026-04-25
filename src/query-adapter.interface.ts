import type { QueryAdapterInput } from "./query-adapter-input.js";
import type { QueryAdapterMetadata } from "./query-adapter-metadata.js";
import type { QueryAdapterResult } from "./query-adapter-result.js";
import type { QueryLanguage, QueryTarget } from "./types.js";

/**
 * Adapter contract used by Logarys console-manager to convert a query language
 * into a target query format.
 */
export interface QueryAdapter {
  getMetadata(): QueryAdapterMetadata;

  supports(language: QueryLanguage, target: QueryTarget): boolean;

  convert(input: QueryAdapterInput): QueryAdapterResult;
}
