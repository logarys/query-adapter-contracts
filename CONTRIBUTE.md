# Contributing to @logarys/query-adapter-contracts

Thank you for contributing to Logarys query adapter contracts.

This package defines the public TypeScript contracts used by Logarys query adapters. It should stay small, stable, and independent from any concrete query language or storage engine.

## Goals

- Provide shared interfaces for query adapters.
- Keep adapters interchangeable through a common contract.
- Avoid coupling the contract package to MongoDB, RSQL, SQL, Lucene, or any concrete implementation.
- Preserve backward compatibility as much as possible.

## Package scope

This package may contain:

- TypeScript interfaces.
- Shared type aliases.
- Small contract-level errors.
- Adapter factory types.
- Documentation and examples.

This package should not contain:

- RSQL parsing logic.
- MongoDB query generation.
- Database drivers.
- NestJS-specific services.
- Runtime plugin loading logic.
- Business-specific Logarys code.

Concrete implementations should live in separate packages, for example:

```txt
@logarys/rsql-mongodb-adapter
@logarys/sql-mongodb-adapter
@logarys/lucene-mongodb-adapter
```

## Development setup

Install dependencies:

```bash
npm install
```

Build the package:

```bash
npm run build
```

Run tests:

```bash
npm test
```

## Coding rules

- Keep source code in `src/`.
- Keep exported public contracts stable.
- Use explicit TypeScript types.
- Do not introduce framework dependencies.
- Do not introduce database-specific dependencies.
- Prefer additive changes over breaking changes.
- Keep comments and documentation in English.

## Public export rules

Any public interface or type must be exported from:

```txt
src/index.ts
```

Before opening a pull request, verify that the generated declaration files contain the expected exports:

```bash
npm run build
```

## Versioning rules

Use semantic versioning:

- Patch version for documentation, tests, or non-breaking internal changes.
- Minor version for new optional fields or new exported types.
- Major version for breaking changes in public interfaces.

Examples:

```txt
1.0.1 -> documentation or test update
1.1.0 -> new optional metadata field
2.0.0 -> required method added to QueryAdapter
```

## Adapter compatibility

Adapters are expected to expose a `createAdapter()` function:

```ts
import type { QueryAdapter } from "@logarys/query-adapter-contracts";

export function createAdapter(): QueryAdapter {
  return new MyAdapter();
}
```

The adapter instance must implement:

```ts
getMetadata()
supports(language, target)
convert(input)
```

## Security considerations

This contract package should help implementations stay safe, but it must not execute or load external code.

Security-sensitive behavior belongs in the consuming application or implementation packages, for example:

- Whitelisting allowed fields.
- Blocking unsafe MongoDB operators.
- Validating plugin package metadata.
- Running external adapters in isolated processes.
- Restricting Git repository installation sources.

## Pull request checklist

Before submitting a change, check:

- `npm run build` passes.
- `npm test` passes.
- Public exports are updated in `src/index.ts` when needed.
- README examples are still valid.
- No implementation-specific dependency was added.
- Breaking changes are clearly documented.

## Recommended commit style

Use simple conventional commits:

```txt
feat: add adapter capability metadata
fix: export QueryAdapterModule type
docs: add dynamic adapter example
test: add contract shape test
chore: update package metadata
```

## Publishing

Only maintainers should publish the package.

Build before publishing:

```bash
npm run build
npm test
npm publish --access public
```
