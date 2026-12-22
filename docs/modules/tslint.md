---
description: Modern alternative to the tslint package for linting TypeScript
---

# Replacements for `tslint`

**Motivation:** `tslint` is [deprecated](https://github.com/palantir/tslint/issues/4534) in favor of ESLint.

## `typescript-eslint`

[`typescript-eslint`](https://typescript-eslint.io/getting-started/) lets ESLint lint TypeScript and covers most of the TSLint core rules. The config format and rule names are different, and [`tslint-to-eslint-config`](https://github.com/typescript-eslint/tslint-to-eslint-config) can convert an existing config.

```js
// eslint.config.js
import eslint from '@eslint/js'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig(
  eslint.configs.recommended,
  tseslint.configs.recommended
)
```
