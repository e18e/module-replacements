---
description: Modern alternative to the @storybook/test-runner package for testing stories
---

# Replacements for `@storybook/test-runner`

**Motivation:** Storybook 11 [removed support](https://github.com/storybookjs/storybook/blob/next/MIGRATION.md#test-runner-support-removed) for `@storybook/test-runner`.

## `@storybook/addon-vitest`

[`@storybook/addon-vitest`](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon) is what Storybook recommends instead. It runs your stories as Vitest tests in a real browser, and the stories themselves don't have to change.

> [!NOTE]
> The addon only works with Vite-based Storybook frameworks, such as `@storybook/react-vite` or `@storybook/nextjs-vite`. If your Storybook uses Webpack, switch to a Vite-based framework first.

Add it with the Storybook CLI, which also sets up the Vitest config:

```bash
npx storybook add @storybook/addon-vitest
```

Then update the test script:

```json
{
  "scripts": {
    "test-storybook": "test-storybook", // [!code --]
    "test-storybook": "vitest --project=storybook" // [!code ++]
  }
}
```

See the [migration guide](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon/migration-guide) for the config files to remove and the CI changes.
