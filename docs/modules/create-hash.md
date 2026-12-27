---
description: Modern alternatives to `create-hash` and similar hashing packages
---

# Replacements for `create-hash` and similar hashing packages

**Motivation:** `create-hash` is the crypto-browserify version of Node's `createHash`, which is built into Node.js, and browsers can hash with the Web Crypto API.

## `crypto.createHash` (native, Node.js)

It has the same API (`update()`, `digest()` and the stream interface), so in Node.js it's an import swap.

```js
import { createHash } from 'node:crypto' // [!code ++]
import createHash from 'create-hash' // [!code --]

const hash = createHash('sha256').update('hello').digest('hex')
```

## `crypto.subtle.digest` (native, browser)

[`crypto.subtle.digest`](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) supports SHA-1, SHA-256, SHA-384 and SHA-512. It's async and has no MD5 or RIPEMD-160.

```js
async function sha256(data) {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(data)
  )

  return new Uint8Array(digest).toHex()
}

const hash = await sha256('hello')
```

## `@noble/hashes`

For synchronous hashing in browsers, or for MD5 and RIPEMD-160:

```js
import { sha256 } from '@noble/hashes/sha2.js' // [!code ++]
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils.js' // [!code ++]
import createHash from 'create-hash' // [!code --]

const hash = createHash('sha256').update('hello').digest('hex') // [!code --]
const hash = bytesToHex(sha256(utf8ToBytes('hello'))) // [!code ++]
```
