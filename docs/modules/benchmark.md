---
description: Modern alternative to the benchmark package for measuring code performance
---

# Replacements for `benchmark`

**Motivation:** `benchmark` is archived and depends on `lodash` and `platform`, while `tinybench` is maintained and has no dependencies.

## `tinybench`

[`tinybench`](https://github.com/tinylibs/tinybench) runs sync and async functions and reports both latency and throughput. It is ESM only and needs Node.js 20 or later.

```ts
import Benchmark from 'benchmark' // [!code --]
import { Bench } from 'tinybench' // [!code ++]

new Benchmark.Suite() // [!code --]
  .add('parse', () => JSON.parse('{"ok":true}')) // [!code --]
  .on('cycle', (event) => console.log(String(event.target))) // [!code --]
  .run() // [!code --]
const bench = new Bench() // [!code ++]
bench.add('parse', () => JSON.parse('{"ok":true}')) // [!code ++]
await bench.run() // [!code ++]
console.table(bench.table()) // [!code ++]
```

Async functions can return a promise, so `defer` and `deferred.resolve()` are no longer needed:

```ts
suite.add('load', { defer: true, fn: (d) => load().then(() => d.resolve()) }) // [!code --]
bench.add('load', () => load()) // [!code ++]
```

There is no `filter('fastest')`, so compare the mean throughput, which replaces `hz`:

```ts
const fastest = suite.filter('fastest').map('name') // [!code --]
const hz = (task) => task.result.throughput.mean // [!code ++]
const fastest = bench.tasks.toSorted((a, b) => hz(b) - hz(a))[0].name // [!code ++]
```
