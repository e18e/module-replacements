---
description: Modern alternative to the process-ancestry package for finding the parents of a process
---

# Replacements for `process-ancestry`

## `tinyps`

[`tinyps`](https://github.com/tinylibs/tinyps) has the same `getProcessAncestry` function, along with other process utilities. It's async, so you need to `await` the result.

```ts
import { getProcessAncestry } from 'process-ancestry' // [!code --]
import { getProcessAncestry } from 'tinyps' // [!code ++]

const ancestry = getProcessAncestry(pid) // [!code --]
const ancestry = await getProcessAncestry(pid) // [!code ++]
```
