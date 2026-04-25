export type QueryLanguage = string;

export type QueryTarget = string;

export type FieldType =
  | "string"
  | "number"
  | "boolean"
  | "date"
  | "array"
  | "object";

export type QuerySortDirection = 1 | -1;

export type QueryProjectionMode = 0 | 1;

export type QueryAdapterOperator = string;

export type QueryAdapterValue =
  | string
  | number
  | boolean
  | Date
  | null
  | QueryAdapterValue[];

export type QueryAdapterFilter = Record<string, unknown>;

export type QueryAdapterSort = Record<string, QuerySortDirection>;

export type QueryAdapterProjection = Record<string, QueryProjectionMode>;
