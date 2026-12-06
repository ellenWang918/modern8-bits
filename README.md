<p align="center">
  <img src="docs/assets/modern8-bits-mark.svg" alt="" width="72" />
</p>

<h1 align="center">Modern8-bits</h1>

<p align="center">
  A design system for responsive web products with neutral foundations and subtle 8-bit details.
</p>

<p align="center">
  <a href="https://modern8-bits-up.vercel.app/">Storybook</a> ·
  <a href="https://www.figma.com/design/Ig6OBlF54TZEoe3D8BwwlJ/Modern8-bits">Figma library</a>
</p>

## Explore the system

- **Get started** includes a React starter, a working example, and [AI usage guidelines](docs/guides/ai-usage-guidelines.md) with a copyable prompt in Storybook.
- **Foundation** covers design tokens, alignment, grid and device safe areas, elevation, and Carbon icons. Try Default and Low-fidelity in both light and dark.
- **Component** documents 20 React components. Each guide has an Overview with a Playground, Specs & Guidelines, and Development instructions for developers and AI agents.
- **Pattern** brings components together in Category Selection, Edit Project, and Nested Menus.

## Run Storybook locally

Use Node.js 22 or newer.

```sh
cd storybook
npm ci
npm run storybook
```

Open [local Storybook](http://localhost:6006). For setup and component APIs, read [USAGE.md](USAGE.md).

## Repository structure

| Path | Contents |
| --- | --- |
| [`storybook/src/components/`](storybook/src/components/) | React components, docs, and interaction stories |
| [`storybook/src/foundations/`](storybook/src/foundations/) | Foundation guides, demos, and device measurements |
| [`storybook/src/patterns/`](storybook/src/patterns/) | Workflows that combine components |
| [`storybook/src/docs/`](storybook/src/docs/) | Shared documentation layout and examples |
| [`storybook/src/styles/`](storybook/src/styles/) | Semantic tokens, themes, and presentation styles |
| [`docs/`](docs/) | Guides, maintainer workflows, and the README logo |
| [`scripts/`](scripts/) | Starter packaging and Grid device imports |

## Build and test

Run these commands from `storybook/`.

| Command | Purpose |
| --- | --- |
| `npm run build-storybook` | Build the static Storybook site used by Vercel |
| `npx playwright install chromium` | Install the browser for story tests |
| `npx vitest run` | Run Storybook tests in Chromium |
| `npm run build` | Type-check and build the Vite app |

Figma is the source for design decisions. The React and CSS implementation is maintained separately. See [DESIGN.md](DESIGN.md) for the foundations and [TOKEN-RULE.md](TOKEN-RULE.md) for token naming and Figma-to-CSS mappings.
