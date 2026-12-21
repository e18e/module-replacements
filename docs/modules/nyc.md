---
description: Use c8 instead of the unmaintained nyc
---

# Replacements for `nyc`

**Motivation:** `nyc` is no longer in active maintenance and carries a large dependency tree.

`c8` is the maintained successor for V8 coverage. For most users there should be no behavioural difference.

```js
// package.json
"scripts": { "test": "c8 node --test" }
```

Built-in alternatives are `node --test --experimental-test-coverage` and `vitest run --coverage`.
