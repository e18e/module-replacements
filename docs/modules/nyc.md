---
description: Modern alternative to the nyc package for collecting code coverage
---

# Replacements for `nyc`

**Motivation:** `nyc` has a large dependency tree and instruments your code, while Node.js can now collect coverage natively.

## `c8`

[`c8`](https://github.com/bcoe/c8) uses the coverage built into V8 and can read an existing `.nycrc`. The percentages can be slightly different, so you may need to adjust your thresholds.

```json
{
  "scripts": {
    "test": "nyc mocha", // [!code --]
    "test": "c8 mocha" // [!code ++]
  }
}
```

## `vitest`

If your tests run on [`vitest`](https://vitest.dev/guide/coverage.html), it collects coverage itself with the `@vitest/coverage-v8` provider, so you don't need a separate tool.

```json
{
  "scripts": {
    "test": "nyc vitest run", // [!code --]
    "test": "vitest run --coverage" // [!code ++]
  }
}
```

## `node:test`

The [Node.js test runner](https://nodejs.org/api/test.html#collecting-code-coverage) can collect coverage with the `--experimental-test-coverage` flag.

```json
{
  "scripts": {
    "test": "nyc node --test", // [!code --]
    "test": "node --test --experimental-test-coverage" // [!code ++]
  }
}
```
