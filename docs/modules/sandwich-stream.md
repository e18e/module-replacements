---
description: Native Node.js alternative to the sandwich-stream package for joining streams
---

# Replacements for `sandwich-stream`

## `node:stream`

An async generator passed to [`Readable.from`](https://nodejs.org/api/stream.html#streamreadablefromiterable-options) can join streams with a head, tail and separator.

Before:

```js
import { SandwichStream } from 'sandwich-stream'

const sandwich = new SandwichStream({
  head: 'top\n',
  tail: '\nbottom',
  separator: '\n---\n'
})

sandwich.add(stream1).add(stream2).pipe(process.stdout)
```

After:

```js
import { Readable } from 'node:stream'

async function* createSandwich(streams, { head, tail, separator }) {
  if (head) yield head

  for (const [i, stream] of streams.entries()) {
    if (i > 0 && separator) yield separator
    yield* stream
  }

  if (tail) yield tail
}

const streams = [stream1, stream2]
const sandwich = Readable.from(
  createSandwich(streams, {
    head: 'top\n',
    tail: '\nbottom',
    separator: '\n---\n'
  })
)

// without this, a stream that fails before its turn throws an uncaught error
for (const stream of streams) {
  stream.on('error', (err) => sandwich.destroy(err))
}

sandwich.pipe(process.stdout)
```
