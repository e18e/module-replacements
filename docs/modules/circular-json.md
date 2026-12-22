---
description: Modern alternative to the circular-json package for serializing circular structures
---

# Replacements for `circular-json`

**Motivation:** `circular-json` is deprecated, and its author recommends `flatted` as the successor.

## `flatted`

[`flatted`](https://github.com/WebReflection/flatted) has the same `parse` and `stringify` functions. The output format is different, so it can't read strings that were saved with `circular-json`.

```js
import { parse, stringify } from 'circular-json' // [!code --]
import { parse, stringify } from 'flatted' // [!code ++]

const obj = {}
obj.self = obj

parse(stringify(obj))
```
