interface ComponentGuideData {
  specs: readonly (readonly [label: string, value: string])[]
  ai: readonly string[]
}

export const componentGuideData = {
  Badge: {
    specs: [
      ['Minimum height', '24 px. Short labels use their natural width.'],
      ['Variants', 'Neutral, strong, and pixel. Badge is a text indicator.'],
    ],
    ai: [
      'Use Badge for a short status next to the item it describes. Pick neutral for routine metadata and strong for a status that needs emphasis.',
      'If a status changes after an action, announce the change from the surrounding workflow and keep the status text explicit in every appearance.',
    ],
  },
  Breadcrumb: {
    specs: [
      ['Trail', 'An ordered list of ancestor links followed by the current page. Long trails wrap.'],
      ['Link targets', '48 px minimum height. The current page is marked with aria-current.'],
    ],
    ai: [
      'Build the path from the application’s actual ancestor routes. Pass parents as items and the page name as current.',
      'Check that every parent link works, the current page is announced, and a long page name remains readable on mobile.',
    ],
  },
  Button: {
    specs: [
      ['Minimum heights', '32 px small, 40 px medium, 48 px large.'],
      ['Icon sizes', '16 px beside text. Icon-only buttons use 16, 20, or 24 px for small, medium, or large.'],
      ['Group spacing', '12 px between actions. Use the same size within a group.'],
    ],
    ai: [
      'Reuse Button with the variant, size, and accessible name shown here. Use one contained action for a task, type="submit" inside form submissions, and a link for navigation.',
      'Keep the loading and idle labels available from the first render. Check focus, pending feedback, repeated submission, and action order at narrow widths.',
    ],
  },
  Card: {
    specs: [
      ['Internal spacing', '24 px padding and 32 px between sections.'],
      ['Shape', '8 px default radius. Pixel and low-fidelity cards have square corners.'],
    ],
    ai: [
      'Use Card to group a related title, body, and optional footer. Put controls in the body or footer, and use Tile when the entire item is a single destination.',
      'Check long titles and different amounts of body content in repeated cards. Keep their shared alignment and reading order.',
    ],
  },
  Checkbox: {
    specs: [
      ['Indicator', '20 px square with a check mark when selected.'],
      ['Spacing', '12 px between the box and label.'],
    ],
    ai: [
      'Use Checkbox for independent choices or multiple selections. Group related choices with fieldset and legend and use checked and onChange if the form owns the state.',
      'Check clicking the label, Space to toggle, and validation for a required group. Use the supported checked and unchecked states.',
    ],
  },
  Dialog: {
    specs: [
      ['Width', 'Up to 32 rem, with responsive viewport gutters.'],
      ['Footer', '12 px action gap. Actions stack at viewport widths of 420 px and below.'],
      ['Focus', 'Native modal focus containment and Escape dismissal.'],
    ],
    ai: [
      'Use Dialog for a short decision. Keep open state in the parent and keep the trigger mounted. For a consequential action, place Cancel first and use initialFocusRef when placement alone won’t give it focus.',
      'Verify Escape, keyboard focus containment, and focus return after either action. Check that the explanatory text names the consequence.',
    ],
  },
  'Dropdown Menu': {
    specs: [
      ['Menu surface', 'At least 12 rem or the width of the trigger when space permits. The menu fits the available viewport.'],
      ['Item height', '40 px minimum, 48 px on narrow or coarse-pointer layouts.'],
    ],
    ai: [
      'Use DropdownMenu for commands such as Rename and Archive. Give each command a stable id, a readable label, and its own onSelect callback.',
      'Check Arrow keys and Escape, focus return, and placement near a viewport edge. Use Select for a form value and the Nested Menus pattern for submenu guidance.',
    ],
  },
  Input: {
    specs: [
      ['Control height', '44 px minimum.'],
      ['Feedback', 'A visible label and one hint or error message. Focus stays at the field edge.'],
    ],
    ai: [
      'Reuse Input with the native type that matches the data. Provide a visible label, a form name, and any required or format constraints.',
      'Test empty and invalid entries. Explain how to correct errors and check that the message stays linked to the input on keyboard focus.',
    ],
  },
  List: {
    specs: [
      ['Variants', 'Bulleted, numbered, and rows. Numbered lists render an ordered list.'],
      ['Row spacing', '12 px between the artwork, main content, and trailing content.'],
    ],
    ai: [
      'Choose numbered for ordered steps, bulleted for related items, and rows for items with metadata. Compose ListItem children and use stable data keys.',
      'Keep links and buttons as distinct controls inside the row. Check that descriptions wrap and each trailing action or status stays with its item.',
    ],
  },
  Modal: {
    specs: [
      ['Width', 'Up to 32 rem, with responsive viewport gutters.'],
      ['Footer', '12 px action gap. Actions stack at viewport widths of 420 px and below.'],
      ['Focus', 'Uses the same native modal as Dialog.'],
    ],
    ai: [
      'Use Modal for a short task. Keep its open state, form values, and save handler in the parent. Give the surface a title and let the caller close it after a successful save.',
      'Verify the initial focus target, validation, Cancel, Escape, and focus return. Keep longer workflows on their own page.',
    ],
  },
  'Progress Bar': {
    specs: [
      ['Track height', '8 px.'],
      ['Value', '0–100% for a known total. The pending state displays a message and respects reduced motion.'],
    ],
    ai: [
      'Use ProgressBar with a percentage calculated from real work completed. Omit value while the total is unknown.',
      'Show a separate result when the operation completes or fails. Verify that the pending state remains understandable with reduced motion enabled.',
    ],
  },
  Radio: {
    specs: [
      ['Indicator', '20 px circle with a filled centre when selected.'],
      ['Row height', '44 px minimum.'],
    ],
    ai: [
      'Use a fieldset and legend for one choice among visible options. Give every Radio in the group the same name and a distinct value.',
      'Check arrow-key selection, the required-choice error, and the selected mark in light and dark appearances.',
    ],
  },
  Search: {
    specs: [
      ['Control height', '44 px minimum.'],
      ['Clear action', 'Visible for an editable field with a query. It returns focus to the input.'],
    ],
    ai: [
      'Use Search for the query and keep the result list and loading state in the application. Label the scope clearly and provide meaningful result and empty messages.',
      'Test clearing by keyboard and button, focus return, and changed results. Use a form when search runs on submission.',
    ],
  },
  Select: {
    specs: [
      ['Control height', '44 px minimum.'],
      ['Picker', 'Single selection using a native select with option or optgroup children.'],
    ],
    ai: [
      'Use Select for one form value from a known list. Give the field a visible label and submit name, and give each option a stable value.',
      'Check initial selection, required validation, a long selected label, and the native picker on the target device.',
    ],
  },
  'Skeleton Loading': {
    specs: [
      ['Default shapes', '16 px text line, 48 px block, or a 32 px circle.'],
      ['Accessibility', 'Static placeholders are hidden from assistive technology. The content region owns the busy state.'],
    ],
    ai: [
      'Build Skeleton shapes from the expected layout. Put aria-busy on the loading content region and announce status separately.',
      'Check that placeholder dimensions reserve room for the final content. Replace placeholders with the content, an empty state, or an error when loading ends.',
    ],
  },
  Slider: {
    specs: [
      ['Control and thumb', '48 px control height with a 16 px square thumb.'],
      ['Range', 'Defaults to 0–100 in steps of 1. Use formatValue to display units.'],
    ],
    ai: [
      'Use Slider for one controlled numeric value. Set bounds and a meaningful step, store changes in the caller, and format the value with its unit.',
      'Verify arrow keys, Home and End, pointer adjustment, and the exact value. Offer a numeric field if the task requires precise entry.',
    ],
  },
  Tabs: {
    specs: [
      ['Tab height', '48 px minimum.'],
      ['Interaction', 'Arrow keys, Home, and End select ready-to-display panels. One panel is visible at a time.'],
    ],
    ai: [
      'Use Tabs for related content within a page and give each item a stable id. Supply panel content that is ready when keyboard navigation reaches it.',
      'Check keyboard movement, disabled items, long tab labels, and state after switching panels. Use links for separate pages.',
    ],
  },
  Textarea: {
    specs: [
      ['Initial size', 'Four rows by default. Use rows to match the expected response.'],
      ['Resize', 'Vertical resize. Required, maxLength, and other supported native attributes apply.'],
    ],
    ai: [
      'Use Textarea for multiline content with a visible label, realistic rows, and a hint only when useful. Use a native limit if the product has a real length rule.',
      'Test multiline input, long text, keyboard focus, and any validation message at a narrow width.',
    ],
  },
  Tile: {
    specs: [
      ['Internal spacing', '16 px padding and 12 px between content and artwork.'],
      ['Interaction', 'Static surface, native link, or native button. Interactive tiles have one focus stop.'],
    ],
    ai: [
      'Choose href for a destination, onClick for a command, or neither for display. Put the action in the tile’s label.',
      'Keep controls out of an interactive tile. Check its keyboard focus, long text, and target at the narrowest layout.',
    ],
  },
  Toggle: {
    specs: [
      ['Control height', '48 px minimum label row.'],
      ['Track', '40 × 24 px with a 12 px thumb. Text also shows On or Off.'],
    ],
    ai: [
      'Use Toggle for a binary setting that applies immediately. Give the setting a stable label and connect its state to the real preference.',
      'Check Space to toggle, the visible On or Off state, and whether a disabled setting has an explanation. Use Checkbox for a choice applied on submission.',
    ],
  },
} satisfies Record<string, ComponentGuideData>

export type GuideTitle = keyof typeof componentGuideData

