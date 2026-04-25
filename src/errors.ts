export class QueryAdapterError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "QueryAdapterError";
  }
}

export class UnsupportedQueryAdapterError extends QueryAdapterError {
  constructor(language: string, target: string) {
    super(`No query adapter found for ${language} -> ${target}`);
    this.name = "UnsupportedQueryAdapterError";
  }
}

export class InvalidQueryAdapterPackageError extends QueryAdapterError {
  constructor(packageName: string, reason: string) {
    super(`Invalid query adapter package ${packageName}: ${reason}`);
    this.name = "InvalidQueryAdapterPackageError";
  }
}
