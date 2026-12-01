---
description: Replace formdata-polyfill with the built-in FormData and Response globals
---

# Replacements for `formdata-polyfill`

**Motivation:** `FormData` is available globally in Node.js (since v18.0.0), Deno, Bun, and all modern browsers, removing the need for a polyfill.

## `FormData` (native, since Node.js 18.0.0)

Remove the `formdata-polyfill` import and use the global [`FormData`](https://developer.mozilla.org/en-US/docs/Web/API/FormData) directly.

<!-- prettier-ignore -->
```js
import { FormData } from 'formdata-polyfill/esm.min.js' // [!code --]

const form = new FormData()
form.append('name', 'value')
```

### `formDataToBlob()`

Use [`new Response(form).blob()`](https://developer.mozilla.org/en-US/docs/Web/API/Response/blob) instead of the `formDataToBlob` helper.

<!-- prettier-ignore -->
```js
import { formDataToBlob } from 'formdata-polyfill/formdata-to-blob.js' // [!code --]

const blob = formDataToBlob(form) // [!code --]
const blob = await new Response(form).blob() // [!code ++]
```
