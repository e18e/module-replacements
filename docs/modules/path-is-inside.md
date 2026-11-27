---
description: Native alternatives to the path-is-inside package for checking whether one path is inside another
---

# Replacements for `path-is-inside`

**Motivation:** `path-is-inside` has not been updated since 2016, and the same check can be done natively with `node:path`.

This uses the same [`path.relative`](https://nodejs.org/api/path.html#pathrelativefrom-to) approach as [`is-path-inside`](./is-path-inside.md), with one key difference: `path-is-inside` considers a path to be inside itself, so an empty `relation` returns `true` instead of `false`.

The comparison against `path.resolve` catches paths on a different Windows drive (or UNC root), where `path.relative` returns an absolute path rather than one starting with `..`.

<!-- prettier-ignore -->
```ts
import pathIsInside from 'path-is-inside' // [!code --]
import path from 'node:path' // [!code ++]

const pathIsInside = (childPath, parentPath) => { // [!code ++]
  const relation = path.relative(parentPath, childPath) // [!code ++]
  return ( // [!code ++]
    relation !== '..' && // [!code ++]
    !relation.startsWith(`..${path.sep}`) && // [!code ++]
    relation !== path.resolve(childPath) // [!code ++]
  ) // [!code ++]
} // [!code ++]
```

Like `path-is-inside`, `path.relative` treats paths as case-insensitive on Windows and case-sensitive on POSIX, and does not touch the filesystem (so symlinks are not resolved). Unlike `path-is-inside`, which only strips a trailing separator and checks string prefixes, `path.relative` normalizes segments like `..` and resolves relative paths against `process.cwd()`. For example, `pathIsInside('/a/../b', '/a')` returns `false` instead of `true`.
