---
description: Native alternatives to the is-path-inside and path-is-inside packages for checking whether one path is inside another
---

# Replacements for `is-path-inside` and `path-is-inside`

[`path.relative`](https://nodejs.org/api/path.html#pathrelativefrom-to) gives you the route from the parent to the child. If that route is empty, or climbs out with `..`, the child is not inside the parent.

The comparison against `path.resolve` catches paths on a different Windows drive, where `path.relative` returns an absolute path rather than one starting with `..`.

```ts
import path from 'node:path'

const isPathInside = (childPath, parentPath) => {
  const relation = path.relative(parentPath, childPath)
  return Boolean(
    relation &&
    relation !== '..' &&
    !relation.startsWith(`..${path.sep}`) &&
    relation !== path.resolve(childPath)
  )
}

isPathInside('/a/b', '/a') // true
isPathInside('/a', '/a') // false
isPathInside('/b', '/a') // false
```

Note that this is purely a string comparison. Neither the package nor the replacement touches the filesystem, so symlinks are not resolved.
