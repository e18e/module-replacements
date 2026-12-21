---
description: Use flatted instead of the deprecated circular-json
---

# Replacements for `circular-json`

**Motivation:** `circular-json` is deprecated and in maintenance only; its successor is `flatted`.

`flatted` has the same `parse` and `stringify` API as `JSON`, with no dependencies. The output format differs, so strings saved with `circular-json` cannot be read by `flatted`.

```js
import { parse, stringify } from 'flatted'

const obj = {}
obj.self = obj

parse(stringify(obj)).self // the parsed object itself
```
