---
description: Modern alternative to the nyc package for collecting code coverage
---

# Replacements for `nyc`

**Motivation:** `nyc` has a large dependency tree and instruments your code, while Node.js can now collect coverage natively.

## `c8`

[`c8`](https://github.com/bcoe/c8) uses the coverage built into V8 and can read an existing `.nycrc`. The percentages can be slightly different, so you may need to adjust your thresholds. If you use Vitest or the Node.js test runner, they have their own coverage option instead.

```json
{
  "scripts": {
    "test": "nyc mocha", // [!code --]
    "test": "c8 mocha" // [!code ++]
  }
}
```
