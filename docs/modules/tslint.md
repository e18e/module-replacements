---
description: Replace the deprecated TSLint with ESLint and typescript-eslint
---

# Replacements for `tslint`

**Motivation:** TSLint was deprecated in favor of ESLint and has not been published since 2020.

Use ESLint with `typescript-eslint` instead. Most core TSLint rules have equivalents there, and `tslint-to-eslint-config` can convert an existing config, though custom rules need rewriting.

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
