# Agent guidelines

## Pull requests and issues

A pull request must reference an existing issue that a maintainer has accepted (`accepted` label). If no such issue exists, do not open the pull request; open an issue first.

Before creating a pull request or issue, ask the user to provide the description and use their text as-is. If the user declines or asks you to write it yourself, keep the description to 1–2 sentences stating what changed and why. Do not include file-by-file summaries, edge-case analyses, or positive validation summaries (such as build, lint, or custom test results). Only mention validation when something failed, was skipped, or could not be verified.

## Manifests and documentation

Manifests must be sorted using `pnpm sort-manifests`. Manifest `description` fields should explain the concept in plain prose rather than restating what the code example already shows (for example, write `"To check if objects are shallow equal, you can compare the number of own keys and their values instead."` rather than `"You can compare the number of own keys and then use Array.prototype.every with Object.hasOwn to check each value with ===."`).

Documentation in `docs/modules/*.md` and issue code examples should stay minimal: 1–2 sentences of prose and a short snippet showing only the primary migration pattern, without subheadings or complex edge-case handling.
