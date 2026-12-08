---
description: Modern alternatives to the ncp package for recursively copying files and directories in Node.js
---

# Replacements for `ncp`

**Motivation:** `ncp` has not been updated since 2015, and recursive file and directory copying is now built into Node.js.

## `fs.promises.cp` (native)

[`fs.promises.cp`](https://nodejs.org/api/fs.html#fspromisescpsrc-dest-options) (added in Node.js 16.7.0, stable since 22.3.0) recursively copies files and directories when passed `{ recursive: true }`. Synchronous (`fs.cpSync`) and callback (`fs.cp`) variants are also available.

<!-- prettier-ignore -->
```js
import { ncp } from 'ncp' // [!code --]
import { cp } from 'node:fs/promises' // [!code ++]

ncp('src', 'dest', { filter: (file) => !file.endsWith('.log') }, (err) => { // [!code --]
  if (err) throw err // [!code --]
}) // [!code --]
await cp('src', 'dest', { // [!code ++]
  recursive: true, // [!code ++]
  filter: (file) => !file.endsWith('.log') // [!code ++]
}) // [!code ++]
```

## Option mapping

- `recursive`: `ncp` copies directories recursively by default, whereas `fs.promises.cp` requires `{ recursive: true }`.
- `clobber: false` → `force: false` (do not overwrite existing files).
- `dereference` → `dereference` (copy symlink targets instead of symlinks).
- `filter`: `ncp` accepts a `RegExp` or function; `fs.promises.cp` accepts a `filter(src, dest)` function, so convert regular expressions to `(src) => regex.test(src)`.

## Unsupported features

`limit`, `transform` streams, and the `ncp` CLI do not have direct native equivalents in `node:fs`.
