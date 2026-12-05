# Modern8-bits Storybook

This folder contains the React, TypeScript, and Vite component library and Storybook app. Shared CSS tokens are in `src/styles/tokens.css` and use the `--m8-` prefix. Import components and their TypeScript types from `src/components`.

Each component guide has three tabs. **Overview** contains usage guidance and a working example. **Specs & Guidelines** contains the anatomy, measurements, variants, and states. **Development** contains the React example and props reference alongside component-specific guidance for AI agents. **Pattern / Edit Project** shows how components work together.

Use the shared Playground for an overview’s main example. Expose settings the example supports and keep the preview aligned to the start edge with responsive gutters. Follow the button-group rules for action order, spacing, and narrow layouts.

**Foundation / Grid** documents responsive web and mobile layout, with interactive column and device safe-area explorers. The initial device inventory covers iPhone 18 Pro Max, iPhone 17 Pro, iPhone Duo, and iPad Air 13-inch (M4). Device selectors, diagrams, coverage cards, and downloadable measurements derive from one local dataset. Follow [the device-extension workflow](../docs/agents/grid-devices.md) to add or refresh profiles from safearea.info. Development startup and Storybook builds prepare the downloadable guide and data automatically; they do not publish the site.

Start with **Get started / Getting Started**, immediately after Overview. Its local controls demonstrate default and low-fidelity presentation independently of light and dark appearance. The example preserves form values, selection, and results when switching. Component stories also have a Presentation toolbar. Read [USAGE.md](../USAGE.md) for setup and guidance for people building with coding agents.

The Design Token reference includes the 13 Presentation variables added in Figma, bringing the inventory to 119. See [presentation verification](../.scratch/foundations-first-release/presentation-result.md) for the Figma comparison and recorded checks. These changes are local until deployed.

## Run locally

From this folder:

```sh
npm ci
npm run dev
```

## Open Storybook

```sh
npm run storybook
```

Use Storybook to review component variants in isolation. The Figma file is embedded in the Design panel as a shared reference. Gap 7 aligns 106 variables and 16 text styles, including typography, geometry, layout, and motion. The Design Token page documents current mappings and supported subsets; additional Figma sizes/states and code pixel treatments do not imply identical component APIs. See the [gap 7 results](../.scratch/foundations-first-release/gap-7-result.md). Set story-level design links only after checking the corresponding mapping.

## Deploy on Vercel

`vercel.json` builds Storybook and publishes the `storybook-static` output. When importing the GitHub repository, set Vercel's Root Directory to `storybook`.
