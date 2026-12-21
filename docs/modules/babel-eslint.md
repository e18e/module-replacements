---
description: Use @babel/eslint-parser instead of the renamed babel-eslint
---

# Replacements for `babel-eslint`

**Motivation:** `babel-eslint` was renamed to `@babel/eslint-parser` and no longer receives updates.

It does the same job from the Babel repo. `@babel/core` is now a peer dependency, and projects without a Babel config need `requireConfigFile: false`.

```js
// eslint.config.js
import babelParser from '@babel/eslint-parser'

export default [{ languageOptions: { parser: babelParser } }]
```
