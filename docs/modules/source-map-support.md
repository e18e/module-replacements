---
description: Native Node.js alternatives to the source-map-support package for mapping stack traces back to original sources
---

# Replacements for `source-map-support` / `@cspotcode/source-map-support`

**Motivation:** Node.js maps stack traces back to their original sources on its own, so transpiled code no longer needs [`source-map-support`](https://github.com/evanw/node-source-map-support) to get readable traces.

## `--enable-source-maps` (native, since Node.js v12.12.0)

The [`--enable-source-maps`](https://nodejs.org/api/cli.html#--enable-source-maps) flag turns on source map support for the whole process, including `node_modules` and generated code. It has been stable since v15.11.0 / v14.18.0.

```bash
node -r source-map-support/register index.js # [!code --]
node --enable-source-maps index.js # [!code ++]
```

If you called `install()` or imported `source-map-support/register` in code, delete that line and start the process with the flag instead. When the command is not yours to edit, set it through the environment:

```bash
NODE_OPTIONS="--enable-source-maps" node index.js
```

## What native support does not cover

Stay on the package if you depend on any of these:

- `environment: 'browser'`. Native support is part of the Node runtime and has no browser equivalent.
- `retrieveSourceMap` and `retrieveFile`. There is no built-in way to supply your own map or file loader, so sources fetched over the network or from a virtual filesystem are out of reach.

## `@cspotcode/source-map-support`

You almost certainly did not install [`@cspotcode/source-map-support`](https://github.com/cspotcode/node-source-map-support) yourself. It is a fork that arrives as a dependency of `ts-node`, and it leaves when `ts-node` does. If you do depend on it directly, the flag above replaces it exactly as it does the original.
