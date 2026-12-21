---
description: Modern alternatives to the `karma` test runner
---

# Replacements for `karma`

**Motivation:** `karma` is [deprecated](https://github.com/karma-runner/karma#karma-is-deprecated-and-is-not-accepting-new-features-or-general-bug-fixes) and no longer accepts new features or general bug fixes.

## `@web/test-runner`

[Web Test Runner](https://modern-web.dev/docs/test-runner/overview/) is the closest to Karma: it runs your test files in real browsers and uses Mocha by default.

A Karma config like this:

```js
// karma.conf.js
module.exports = function (config) {
  config.set({
    frameworks: ['mocha', 'chai'],
    files: ['test/**/*.test.js'],
    browsers: ['ChromeHeadless'],
    singleRun: true
  })
}
```

becomes:

```js
// web-test-runner.config.mjs
import { playwrightLauncher } from '@web/test-runner-playwright'

export default {
  files: 'test/**/*.test.js',
  nodeResolve: true,
  browsers: [playwrightLauncher({ product: 'chromium' })]
}
```

Test files import their assertions:

```js
import { expect } from '@esm-bundle/chai' // [!code ++]

describe('sum', () => {
  it('adds numbers', () => {
    expect(sum(1, 2)).to.equal(3)
  })
})
```

## `vitest`

[Vitest](https://vitest.dev/) can also run tests in a real browser with [browser mode](https://vitest.dev/guide/browser/). The setup and config are quite different from Karma, but it gives you Vitest's watch mode, mocking and a Jest-compatible `expect`.

```js
// vitest.config.js
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['test/**/*.test.js'],
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }]
    }
  }
})
```

Angular projects can follow the [migrating to Vitest](https://angular.dev/guide/testing/migrating-to-vitest) guide.
