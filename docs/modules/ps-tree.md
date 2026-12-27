---
description: Modern alternative to the ps-tree package for finding the child processes of a process
---

# Replacements for `ps-tree`

## `tinyps`

[`tinyps`](https://github.com/tinylibs/tinyps) has `getDescendants` to list a process's children, and `killTree` for the common case of killing a process along with everything it spawned. It's promise based and works on Windows too.

`getDescendants` returns pids rather than `{ PID, PPID, COMMAND, STAT }` objects, so use `getProcessInfo` if you need more than the pid.

Before:

```ts
import psTree from 'ps-tree'

psTree(pid, (err, children) => {
  const pids = children.map((p) => p.PID)
})
```

After:

```ts
import { getDescendants, killTree } from 'tinyps'

const pids = await getDescendants(pid)

// or kill the process and all of its descendants
await killTree(pid)
```
