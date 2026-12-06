# Build with Modern8-bits

Use this guide when building a product with Modern8-bits, including work performed by a coding agent. Review the interactive [Getting Started page](http://localhost:6006/?path=/docs/get-started-getting-started--docs) for examples.

## Start with one choice

Ask: **“Would you like the default Modern8-bits theme, or a low-fidelity prototype to review the structure?”** Use an existing choice when the user already gave one. Before implementing dependent work, obtain the choice or explain a reasonable default if the user explicitly delegates it.

- **Default:** Space Grotesk headings, IBM Plex Sans UI, IBM Plex Mono metadata, neutral surfaces, and optional pixel accents.
- **Low-fidelity:** IBM Plex Sans throughout, grayscale status feedback, crisp surfaces, and minimal decoration. Keep hierarchy, layout, wording, keyboard focus, validation, and interaction behaviour.
- **Appearance:** light or dark, selected independently of presentation. Use light unless another appearance is requested.

Completion: the selected presentation and appearance are explicit on the product's root wrapper.

## Use the implemented setup

This repository contains a React/TypeScript library in `storybook/src`. It is a local source library; there is no published package name to install. Adapt relative imports to the consuming file.

```tsx
import { Button, Input, Checkbox, Radio, Badge, Card } from './components'
import './styles/tokens.css'
import './styles/global.css'
import './styles/presentation.css'

export function Product() {
  return (
    <div data-theme="light" data-presentation="default">
      <Card title="Project details">
        <Input label="Project name" hint="Choose a clear name." />
        <Checkbox label="Keep planning notes" />
        <Button size="large">Continue</Button>
      </Card>
    </div>
  )
}
```

Set `data-presentation="low-fidelity"` for structural prototypes. Put both attributes on the same wrapper; nested appearance changes should repeat the presentation attribute. Change these attributes without replacing the component tree, so existing input and selection state survives. Storybook's Appearance and Presentation toolbars apply to component stories; Getting Started provides local controls for its documentation example.

For a new project, download the starter from the public Storybook's Start Project page, extract it, run `npm install`, then `npm run dev`. The starter includes the current source, styles, Google Fonts imports with system fallbacks, and selection examples. Run `npm run build` before sharing. Maintainers regenerate the archive with `python scripts/build-starter.py` after changing the shipped library.

Completion: imports resolve, the components are available, and both attributes reach the intended components.

## Choose by purpose

| Component | Use | Implemented choices |
| --- | --- | --- |
| Button | Trigger an action | Contained, outline, ghost or pixel. Three sizes, optional leading or trailing icons, icon-only, loading and disabled. |
| Input | Enter a short value | Visible label, hint, error, disabled, native input attributes, 44px minimum height |
| Textarea | Enter a multiline response | The same field guidance and validation as Input, native textarea attributes, vertical resize |
| Select | Choose one form value from a list | Native select and option elements, visible label, hint, error, disabled |
| Checkbox | Select a binary option | label, description, error, disabled, controlled or uncontrolled checked state; medium 20px box |
| Radio | Choose one option in a group | label, description, error, disabled, native radio attributes; share a name and use distinct values |
| Badge | Show a short label | neutral, strong, pixel |
| Card | Group related content | title, eyebrow, footer, default or pixel |
| Dropdown Menu | Open a short list of commands | Labeled trigger, flat list of items, keyboard navigation, item-level disabled state |
| Dialog | Ask for a decision in a modal | Controlled open state, title, description, content, footer, optional initial focus |
| Toggle | Apply an on or off setting immediately | Native switch semantics, visible label and state, optional description and disabled state |
| Tabs | Switch between views on one page | Horizontal tab list, keyboard navigation, labelled panels, controlled or uncontrolled selection |
| Breadcrumb | Show the current page and its parents | Parent links, wrapping trail, current page text |
| List | Show related items in reading order | Bulleted, numbered, and row variants with optional artwork, description, and trailing content |
| Modal | Complete a short task on a focused surface | Same native modal and API as Dialog |
| Progress Bar | Show how far an operation has advanced | Percentage or an unknown-duration state, visible operation label |
| Search | Enter and clear a query | Named input, hint and error, labelled clear action, controlled or uncontrolled query |
| Slider | Adjust one numeric value | Native range input, labelled value and limits, configurable step |
| Tile | Open one destination or show a short summary | Static surface, link, or button with optional artwork and description |
| Skeleton | Reserve space while content loads | Composable line, block, and circle placeholders |

Use visible labels for fields and clear action verbs for buttons. A placeholder supports a label; it does not replace one. Error props link explicit messages to their input. A disabled control needs explanatory nearby copy when the reason is not obvious.

For single category selection, group Radio options in a fieldset with a legend; native arrow keys move and select. For multiple categories, group Checkbox options; Tab moves and Space toggles. Associate any group error with every affected control, and retain explicit selected marks in all modes. The Category Selection pattern demonstrates group validation and in-memory results.

Use Select for one value from a longer list, and Dropdown Menu for commands such as Rename or Archive. Give menu items stable IDs, a visible label, and an onSelect handler. Dialog uses native modal focus and Escape handling. Keep its trigger mounted so focus can return on close. Try these controls together in the [Edit project workflow](http://localhost:6006/?path=/story/pattern-edit-project--workflow).

Use Toggle for settings that take effect immediately. Use Tabs for ready-to-display views on the same page and Breadcrumb for moving up the page hierarchy. For a search, the application supplies the results and status announcements. Use Progress Bar for operation progress and Skeleton when loading content with a known layout. Set `aria-busy` on the region the skeleton represents and announce loading outside that region.

Input supports native `type="date"` and `type="number"`, including `required`, `min` and `step`. Date values use YYYY-MM-DD. Number fields do not format currencies; label the currency explicitly and handle locale display and decimal-safe calculations separately. No custom date picker or receipt upload API is available.

Use contained for the main action, outline for a visible alternative, ghost for quiet supporting actions, and pixel for an occasional brand accent. Use `leadingIcon` or `trailingIcon` when an icon adds meaning. For `iconOnly`, pass the icon through `leadingIcon` and provide an accessible name. Set `loading={isPending}` throughout an async action and use `loadingLabel` for wording such as “Saving…”. Guard the form submit handler while the request is pending. See the [Button overview](http://localhost:6006/?path=/docs/component-button--overview) for examples.

Choose 32px buttons for dense layouts, 40px for everyday actions, and 48px for touch-first actions. Check spacing between compact targets and let long labels wrap. Figma contains additional sizes, indeterminate selection, and richer Card and Chip structures. Consult the Design Token page for supported code mappings.

In button groups, use at most one contained button, match button heights and leave 12 px (`--m8-space-3`) between actions. Start-align inline forms with Save changes before Cancel. End-align dialog footers with Cancel before confirmation, and focus Cancel first for irreversible actions. Keep Back at the start and Continue at the end of multi-step flows. In narrow toolbars, move less-used actions into a trailing More control. Stack form and dialog actions when space is tight, keeping visual and keyboard order aligned. See [Button groups](http://localhost:6006/?path=/docs/component-button--overview#button-groups) for working examples.

Use Carbon Icons for interface actions, navigation, and status. Import `CarbonIcon` from `./components` for the most common icons, or find other Carbon artwork through the [Icons foundation](http://localhost:6006/?path=/docs/foundation-icons--docs). Keep Carbon’s licence and notices with redistributed assets.

Completion: every used prop exists in the component's TypeScript definition and every interactive control has an accessible name.

## Apply shared rules

Group content with spacing, alignment, and headings. Add a divider only when it clarifies a boundary that the layout alone leaves unclear. Use explanatory text for information people need to act, understand an outcome, or recover from an error. Remove copy that repeats visible labels or states. Preserve accessible names, task instructions, and feedback.

Keep focus visible at the control edge. Use an inset colour that contrasts with filled controls, and keep errors and selections recognisable while the control has focus.

Use semantic colours such as `background/canvas`, `text/primary`, `border/focus`, and `action/primary`; CSS maps `/` to `-` with `--m8-`. Status containers use paired `status/*` and `status/on-*`; inline messages use `status/*/text`. Keep status wording explicit in both presentations, because low-fidelity intentionally removes hue differences.

Read [TOKEN-RULE.md](TOKEN-RULE.md) when choosing, adding, or migrating tokens. Read [DESIGN.md](DESIGN.md) when choosing typography, spacing, layout, geometry, or motion. The [Design Token page](http://localhost:6006/?path=/docs/foundation-design-token--docs) shows implemented values and supported mappings. Figma authors decisions; code is synchronized manually.

For hover-open submenus, follow the safe triangle rule in the [Nested Menus pattern](http://localhost:6006/?path=/docs/pattern-nested-menus--docs). Keep keyboard and touch controls available independently of hover.

Use pixel treatments as deliberate accents in default presentation. Low-fidelity suppresses shadows, pixel typography, rounded Card corners, and hover movement. Preserve state cues such as check marks, outlines, focus separation, and validation messages. For missing media, use a labelled placeholder with the intended dimensions rather than adding decorative artwork.

Completion: the implementation consumes defined tokens, fits a narrow viewport, and preserves meaningful states when presentation changes.

## Handle missing capabilities

Check existing component source and the token reference first. For a missing capability, identify the specific behaviour or API that is required, propose a suitable native HTML element or a scoped extension, and state what needs designing and validating. Keep the inventory honest: do not describe an unimplemented component or Figma-only variant as available code.

## Review before sharing

Try default/light, default/dark, low-fidelity/light, and low-fidelity/dark. In each combination, verify readable text, visible keyboard focus, error wording, disabled states, and narrow layout. Enter data and make a selection, switch modes, and confirm state persists. Review with actual content, then run the relevant existing build and story checks from `storybook/package.json`.

Completion: the four combinations work and any unresolved limitations are stated alongside the result.
