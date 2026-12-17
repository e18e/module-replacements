---
description: Modern alternatives to the rollup-plugin-json package for importing JSON files in Rollup
---

# Replacements for `rollup-plugin-json`

**Motivation:** `rollup-plugin-json` is deprecated, and the Rollup team now maintains it as `@rollup/plugin-json`.

## `@rollup/plugin-json`

[`rollup-plugin-json`](https://github.com/rollup/rollup-plugin-json) is deprecated and no longer maintained. [`@rollup/plugin-json`](https://github.com/rollup/plugins/tree/master/packages/json) is its official successor, maintained by the Rollup team. It's still a default export and takes the same options.

Example:

```js
import json from 'rollup-plugin-json' // [!code --]
import json from '@rollup/plugin-json' // [!code ++]

export default {
  plugins: [json()]
}
```
