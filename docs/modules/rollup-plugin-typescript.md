---
description: Modern alternative to rollup-plugin-typescript for compiling TypeScript in Rollup
---

# Replacements for `rollup-plugin-typescript`

## `@rollup/plugin-typescript`

[`rollup-plugin-typescript`](https://github.com/rollup/rollup-plugin-typescript) is deprecated, and [`@rollup/plugin-typescript`](https://github.com/rollup/plugins/tree/master/packages/typescript) is its official successor. It also type checks your code, so you may see type errors that the old plugin didn't report.

Example:

```js
import typescript from 'rollup-plugin-typescript' // [!code --]
import typescript from '@rollup/plugin-typescript' // [!code ++]

export default {
  plugins: [typescript()]
}
```
