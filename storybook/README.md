# Modern8-bits Storybook

Storybook is the documentation and test environment for the React component library in this folder. Use [the repository README](../README.md) to run Storybook and [USAGE.md](../USAGE.md) to build with the system.

## Document a component

Use the shared component guide for Overview, Specs & Guidelines, and Development. Keep the main interactive example in the Playground. Add controls for settings people can try and document props against the React implementation.

Get started, Foundation, and Pattern pages use the shared guide layout and an “On this page” navigation. Keep the [AI usage guidelines](../docs/guides/ai-usage-guidelines.md) as the source for both the published Markdown and Storybook prompt.

## Maintain foundations and examples

- Check semantic tokens and shared styles in `src/styles/` when documenting a colour, typography, or spacing decision.
- Follow [the Grid device workflow](../docs/agents/grid-devices.md) to update safe-area measurements. The Storybook build prepares the downloadable guide and device data from their source files.
- Run `npx vitest run` for story checks and `npm run build-storybook` for the documentation build.

The [root Vercel configuration](../vercel.json) builds from the repository root and publishes `storybook/storybook-static`.
