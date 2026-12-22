---
description: Modern alternative to the sane package for watching files
---

# Replacements for `sane`

**Motivation:** `sane` was last published in 2021 and has 9 direct dependencies.

## `chokidar`

[`chokidar`](https://github.com/paulmillr/chokidar) is maintained and has a single dependency. It doesn't support globs, so use the `ignored` option to filter files instead.

```js
import sane from 'sane' // [!code --]
import chokidar from 'chokidar' // [!code ++]

const watcher = sane('src') // [!code --]
const watcher = chokidar.watch('.', { cwd: 'src', ignoreInitial: true }) // [!code ++]

watcher.on('change', (file) => console.log(file))
watcher.on('delete', (file) => console.log(file)) // [!code --]
watcher.on('unlink', (file) => console.log(file)) // [!code ++]
```
