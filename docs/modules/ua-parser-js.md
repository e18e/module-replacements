---
description: Modern alternative to ua-parser-js and my-ua-parser for parsing user agent strings
---

# Replacements for `ua-parser-js` and `my-ua-parser`

## `ua-parser-modern`

[`ua-parser-modern`](https://github.com/antfu-collective/ua-parser-modern) is a smaller, ESM only fork of `my-ua-parser`, which was itself forked from `ua-parser-js`. It doesn't read `navigator.userAgent` on its own, so always pass the user agent string.

```ts
import { UAParser } from 'ua-parser-js' // [!code --]
import { parseUA } from 'ua-parser-modern' // [!code ++]

const result = UAParser() // [!code --]
const result = parseUA(navigator.userAgent) // [!code ++]
```
