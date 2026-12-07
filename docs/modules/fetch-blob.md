---
description: Modern alternatives to the fetch-blob package for Blob and File objects
---

# Replacements for `fetch-blob`

**Motivation:** `Blob` and `File` are built into Node.js and all modern browsers.

## `Blob` and `File` (native)

[`Blob`](https://developer.mozilla.org/en-US/docs/Web/API/Blob) is a global since Node.js 18.0.0 and [`File`](https://developer.mozilla.org/en-US/docs/Web/API/File) since Node.js 20.0.0.

<!-- prettier-ignore -->
```js
import { Blob } from 'fetch-blob' // [!code --]
import { File } from 'fetch-blob/file.js' // [!code --]

const blob = new Blob(['hello'], { type: 'text/plain' })
const file = new File([blob], 'hello.txt', { type: 'text/plain' })
```

## `blobFrom` and `blobFromSync`

Use [`fs.openAsBlob`](https://nodejs.org/api/fs.html#fsopenasblobpath-options) (added in Node.js 19.8.0, stable since 22.17.0 and 24.0.0). It returns a promise. For `blobFromSync`, which is also the default export of `fetch-blob/from.js`, use [`fs.openAsBlobSync`](https://nodejs.org/api/fs.html#fsopenasblobsyncpath-options) on Node.js 26.10.0 and later; older versions have no synchronous equivalent.

<!-- prettier-ignore -->
```js
import { blobFrom } from 'fetch-blob/from.js' // [!code --]
import { openAsBlob } from 'node:fs' // [!code ++]

const blob = await blobFrom('./report.pdf', 'application/pdf') // [!code --]
const blob = await openAsBlob('./report.pdf', { type: 'application/pdf' }) // [!code ++]
```

## `fileFrom` and `fileFromSync`

There is no single native call. Wrap the result of `openAsBlob` in a `File`, and take the name and modification time from the path. For `fileFromSync`, do the same with `openAsBlobSync` and `statSync`.

<!-- prettier-ignore -->
```js
import { fileFrom } from 'fetch-blob/from.js' // [!code --]
import { openAsBlob } from 'node:fs' // [!code ++]
import { stat } from 'node:fs/promises' // [!code ++]
import { basename } from 'node:path' // [!code ++]

const file = await fileFrom(path, 'text/plain') // [!code --]
const blob = await openAsBlob(path) // [!code ++]
const { mtimeMs } = await stat(path) // [!code ++]
const file = new File([blob], basename(path), { type: 'text/plain', lastModified: mtimeMs }) // [!code ++]
```

## `createTemporaryBlob` and `createTemporaryFile`

There is no native equivalent. If the data can stay in memory, use `new Blob()` or `new File()`. If it has to live on disk, write it to a temporary directory, open it with `openAsBlob`, and delete it when you are done.
