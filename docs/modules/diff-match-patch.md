---
description: Modern alternative to diff-match-patch for comparing and patching text
---

# Replacements for `diff-match-patch`

## `diff-match-patch-es`

[`diff-match-patch-es`](https://github.com/made-in-common/diff-match-patch-es) is a maintained, ESM only port of `diff-match-patch`. The class methods are now separate functions with camelCase names, and settings such as `Diff_Timeout` are passed as options.

```ts
import DiffMatchPatch from 'diff-match-patch' // [!code --]
import { diff } from 'diff-match-patch-es' // [!code ++]

const dmp = new DiffMatchPatch() // [!code --]
dmp.Diff_Timeout = 2 // [!code --]
const result = dmp.diff_main('hello', 'world') // [!code --]
const result = diff('hello', 'world', { diffTimeout: 2 }) // [!code ++]
```
