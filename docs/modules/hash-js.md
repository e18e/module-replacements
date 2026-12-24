---
description: Modern alternatives to the `hash.js` package for hashing
---

# Replacements for `hash.js`

**Motivation:** `hash.js` hasn't been published since 2018, and all of its algorithms are built into Node.js, with most of them also available in browsers through the Web Crypto API.

## `crypto.createHash` (native, Node.js)

[`createHash`](https://nodejs.org/api/crypto.html#cryptocreatehashalgorithm-options) takes the algorithm name as a string and has the same `update()` and `digest()` methods. For `hash.hmac`, use [`createHmac`](https://nodejs.org/api/crypto.html#cryptocreatehmacalgorithm-key-options).

```js
import hash from 'hash.js' // [!code --]
import { createHash } from 'node:crypto' // [!code ++]

const digest = hash.sha256().update('abc').digest('hex') // [!code --]
const digest = createHash('sha256').update('abc').digest('hex') // [!code ++]
```

## `crypto.subtle.digest` (native, browser)

[`crypto.subtle.digest`](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) supports SHA-1, SHA-256, SHA-384 and SHA-512. It's async and has no SHA-224 or RIPEMD-160.

```js
async function sha256(data) {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(data)
  )

  return new Uint8Array(digest).toHex()
}

const digest = await sha256('abc')
```

## `@noble/hashes`

For synchronous hashing in browsers, or for SHA-224 and RIPEMD-160:

```js
import hash from 'hash.js' // [!code --]
import { sha256 } from '@noble/hashes/sha2.js' // [!code ++]
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils.js' // [!code ++]

const digest = hash.sha256().update('abc').digest('hex') // [!code --]
const digest = bytesToHex(sha256(utf8ToBytes('abc'))) // [!code ++]
```
