---
description: Modern alternative to the nitropack package
---

# Replacements for `nitropack`

**Motivation:** The npm package `nitropack` (v2) has been renamed to `nitro` (v3).

## `nitro`

`nitro` is the official successor to `nitropack`. See the [migration guide](https://nitro.build/docs/migration) for full details.

```json
{
  "dependencies": {
    "nitropack": "latest", // [!code --]
    "nitro": "latest" // [!code ++]
  }
}
```

```ts
import { defineNitroConfig } from 'nitropack/config' // [!code --]
import { defineConfig } from 'nitro' // [!code ++]
```
