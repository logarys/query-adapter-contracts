import type { FieldDefinitions } from "./field-definition.js";

export interface QueryAdapterOptions {
  /**
   * Whitelist of fields accepted by the adapter.
   */
  allowedFields?: FieldDefinitions;

  /**
   * Default limit applied by an adapter when supported.
   */
  defaultLimit?: number;

  /**
   * Maximum limit allowed by an adapter when supported.
   */
  maxLimit?: number;

  /**
   * Optional timezone used for date parsing or date bucket generation.
   */
  timezone?: string;
}
