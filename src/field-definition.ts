import type { FieldType, QueryAdapterOperator } from "./types.js";

export interface FieldDefinition {
  /**
   * Logical field type used by the adapter to cast values safely.
   */
  type: FieldType;

  /**
   * Physical path in the target storage engine.
   *
   * Example: `host` can map to `metadata.host`.
   */
  targetPath?: string;

  /**
   * Backward-compatible alias for MongoDB-oriented adapters.
   */
  mongoPath?: string;

  /**
   * Operators allowed for this field.
   *
   * Example: `["==", "!=", "=in="]`.
   */
  operators?: QueryAdapterOperator[];

  /**
   * Whether this field can be used for sorting.
   */
  sortable?: boolean;

  /**
   * Whether this field can be returned in projections.
   */
  projectable?: boolean;
}

export type FieldDefinitions = Record<string, FieldDefinition>;
