---
description: Modern alternative to the babel-eslint package for linting Babel code with ESLint
---

# Replacements for `babel-eslint`

**Motivation:** `babel-eslint` is deprecated, and the Babel team now maintains it as `@babel/eslint-parser`.

## `@babel/eslint-parser`

[`@babel/eslint-parser`](https://babeljs.io/docs/babel-eslint-parser) is the official successor. It needs `@babel/core` installed and reads your Babel config, so set `requireConfigFile: false` if your project doesn't have one.

```js
// eslint.config.js
import babelParser from 'babel-eslint' // [!code --]
import babelParser from '@babel/eslint-parser' // [!code ++]

export default [
  {
    languageOptions: {
      parser: babelParser
    }
  }
]
```
