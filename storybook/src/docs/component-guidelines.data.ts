import type { GuideTitle } from './component-guide.data'

interface ComponentGuidelines {
  choose: readonly (readonly [situation: string, use: string, reason: string])[]
  rules: readonly (readonly [heading: string, guidance: string])[]
  states: readonly (readonly [state: string, behaviour: string])[]
  refs?: readonly (readonly [label: string, href: string])[]
}

export const componentGuidelines: Record<GuideTitle, ComponentGuidelines> = {
  Badge: {
    choose: [
      ['Show a status beside a project, such as Draft or Active', 'Badge', 'The label travels with the item it describes.'],
      ['Give someone a command, such as Archive project', 'Button', 'Provide a clear action and an interactive target.'],
      ['Let someone include or exclude an option', 'Checkbox', 'Show an independent choice that can be changed.'],
    ],
    rules: [
      ['Put the label next to its subject', 'Place Draft beside the title or in the same list row so it stays meaningful when the layout wraps.'],
      ['Use distinct, short words', 'Use In review and Approved. Keep each status recognisable from its wording in grayscale.'],
    ],
    states: [
      ['Neutral', 'Use for routine statuses and categories in repeated rows.'],
      ['Strong', 'Give one important status greater emphasis, such as Active in a list of projects.'],
      ['Pixel', 'Use as an occasional accent on a meaningful label.'],
      ['Status changes', 'Announce the result through the surrounding workflow when a user action changes a badge.'],
    ],
  },
  Breadcrumb: {
    choose: [
      ['Show where a project sits inside Workspace and Projects', 'Breadcrumb', 'Show the hierarchy and let people jump to a parent.'],
      ['Switch between Summary and Files within the same project', 'Tabs', 'Keep the user on the same page.'],
      ['Move through required steps in a setup flow', 'Step indicator', 'Show the sequence and the current step.'],
    ],
    rules: [
      ['Put the trail above the title', 'Show the path from a familiar ancestor to the current page. Keep the page title and primary navigation available.'],
      ['Give each level a recognisable name', 'Use the same terms as the destinations. Keep parent labels concise and allow the current page name to wrap.'],
    ],
    states: [
      ['Ancestor link', 'Opens that parent level. Each link can be focused and activated independently.'],
      ['Current page', 'Shows the final label as text and identifies it as the current page.'],
      ['Narrow layout', 'The trail wraps. A long page name remains readable and its separator stays with that level.'],
    ],
    refs: [
      ['Atlassian Breadcrumbs', 'https://atlassian.design/components/breadcrumbs/usage'],
    ],
  },
  Button: {
    choose: [
      ['Save changes, add an item, or open a dialog', 'Button', 'Run one clear action in the current context.'],
      ['Open a report or go to another page', 'Link', 'Give the user a real destination.'],
      ['Offer several secondary commands for the same item', 'Dropdown Menu', 'Keep commands like Rename and Duplicate together.'],
    ],
    rules: [
      ['Name the result', 'Use Save changes, Add item, or Archive project. When using an icon alone, give the control the same clear accessible name.'],
      ['Show one main action per group', 'Use Contained for the main action. Distinguish alternatives by emphasis and keep action heights and spacing consistent.'],
      ['Respect reading and focus order', 'Keep form actions start-aligned and dialog actions end-aligned. Follow the button group guidance for exact order and narrow layouts.'],
    ],
    states: [
      ['Keyboard focus', 'Tab reaches enabled buttons. Enter and Space activate them. Focus stays visible at the control edge.'],
      ['Loading', 'Keep the button in place with a specific progress label, such as Saving…. The button prevents repeated activation while busy.'],
      ['Unavailable', 'Explain why a disabled action is unavailable when the reason is unclear. If someone can correct an incomplete form, let them submit and show what to fix.'],
    ],
    refs: [
      ['Atlassian Button usage', 'https://atlassian.design/components/button/usage'],
    ],
  },
  Card: {
    choose: [
      ['Group a project title, summary, status, and a footer action', 'Card', 'Give one item a distinct reading area and room for supporting controls.'],
      ['Make the whole surface open one project brief', 'Tile', 'Offer one focus stop across the surface.'],
      ['Compare several records with short, consistent fields', 'List', 'Use rows for titles, descriptions, and short metadata.'],
    ],
    rules: [
      ['Lead with the title', 'Use a title people can recognise among neighbouring cards. Add an eyebrow when it supplies a category or other useful context.'],
      ['Keep repeated cards on a shared grid', 'Align titles and bodies to the same reading edge. Put an action that applies to the whole card in its footer.'],
    ],
    states: [
      ['Default', 'Use the standard surface for repeated content.'],
      ['Footer action', 'Use a native link or Button inside the card. Put it after the content in reading order.'],
      ['Pixel', 'Use the square-cornered accent for a deliberate highlight. Keep the content order the same.'],
    ],
  },
  Checkbox: {
    choose: [
      ['Let people include Project notes and Milestones independently', 'Checkbox', 'Any combination can be selected before the form is submitted.'],
      ['Let people choose one visibility option from a short set', 'Radio', 'A choice replaces the previous selection.'],
      ['Apply a notifications setting as soon as it changes', 'Toggle', 'The setting takes effect immediately.'],
    ],
    rules: [
      ['Label what gets included', 'Write “Project notes” for an item, or “Send a monthly summary” for a standalone choice. Keep the wording stable after selection.'],
      ['Group related choices', 'Give the group a visible name. Put an option hint under its label, and show a shared error once under the group.'],
    ],
    states: [
      ['Checked and unchecked', 'Clicking a label or pressing Space toggles its associated checkbox. Other choices stay as they were.'],
      ['Invalid group', 'Say what is required, such as “Choose at least one update type,” and associate the message with the affected choices.'],
      ['Unavailable', 'Keep the label visible. Explain the restriction nearby when it is relevant to the next step.'],
    ],
  },
  Dialog: {
    choose: [
      ['Ask for confirmation before archiving a project', 'Dialog', 'Pause the task and give the consequence room to be read.'],
      ['Make a short edit in place, such as renaming a project', 'Modal', 'Use the same surface with fields that can be completed in context.'],
      ['Explain a recoverable error in the current form', 'Inline error message', 'Keep feedback next to the field so someone can correct it.'],
    ],
    rules: [
      ['State the consequence before the action', 'Use “Archive this project?” and explain where the project can still be found. Label the confirming button Archive project.'],
      ['Give the safer action a predictable place', 'Put Cancel first in the footer and focus it initially for consequential actions. Keep footer actions the same height.'],
    ],
    states: [
      ['Opening', 'Focus moves inside the dialog. For archive confirmation, start on Cancel.'],
      ['While open', 'Tab and Shift+Tab keep focus inside the modal surface.'],
      ['Dismissed', 'Escape and Cancel close the dialog and let focus return to its trigger.'],
      ['Confirmed', 'Close after handling the action. Confirm the result where the user resumes their work.'],
    ],
  },
  'Dropdown Menu': {
    choose: [
      ['Offer Rename, Duplicate, and Archive for one project', 'Dropdown Menu', 'Keep secondary commands with the item they affect.'],
      ['Keep a frequent command, such as View details, easy to find', 'Button', 'Leave the action visible beside the overflow trigger.'],
      ['Choose one value to submit with a form', 'Select', 'Show the current value and open the device’s picker.'],
    ],
    rules: [
      ['Use a trigger that names the scope', 'Use More actions beside a named item. Give an icon-only trigger a name that makes its context clear.'],
      ['Make commands easy to scan', 'Use short verbs and keep related commands together. Keep the primary action visible when a toolbar gets narrow.'],
      ['Put overflow after the visible actions', 'Place More actions at the trailing edge of the toolbar. The menu aligns to that edge of the trigger when there is room.'],
    ],
    states: [
      ['Open', 'Activate the trigger or use an arrow key. Focus moves into the menu, which adjusts to the available viewport.'],
      ['Move or run a command', 'Arrow keys move between items. Home and End move to the first and last item. Enter or Space runs an available command.'],
      ['Dismiss', 'Escape closes the menu and returns focus. Tab continues to the next control and dismisses the menu.'],
      ['Unavailable command', 'A disabled item can still be discovered with the arrow keys. Activation has no effect.'],
    ],
  },
  Input: {
    choose: [
      ['Enter a project name, email address, or short number', 'Input', 'Use a single-line field with a visible label.'],
      ['Write notes or a longer explanation', 'Textarea', 'Give the response room to wrap and be reviewed.'],
      ['Find projects by keyword', 'Search', 'Provide query clearing and feedback on matching content.'],
    ],
    rules: [
      ['Name the value and show the format', 'Use Project name as the label. Put a useful example or a constraint in the hint when it helps someone enter the right value.'],
      ['Give the field a width that fits the task', 'Keep related fields aligned. A short numeric field can be compact, while names and addresses need more room.'],
    ],
    states: [
      ['Focused', 'The border sharpens in place. The visible label stays available while someone types.'],
      ['Invalid', 'Show an error below the field that explains how to fix the value. The error takes the hint’s place.'],
      ['Unavailable', 'Use nearby copy to explain a restriction, such as a project name managed by another team.'],
    ],
  },
  List: {
    choose: [
      ['Group a set of related items with equal priority', 'List', 'Use the bulleted variant for a set of related points.'],
      ['Guide someone through tasks in a specific sequence', 'List', 'Use the numbered variant to show order.'],
      ['Show files with descriptions and review statuses', 'List', 'Use rows to align consistent information across items.'],
      ['Give each item its own summary and supporting controls', 'Card', 'Allow more room for independent content and actions.'],
    ],
    rules: [
      ['Put the identifying text first', 'Lead with Project brief or Research notes. Add supporting details when they help people tell entries apart.'],
      ['Use the same slots across rows', 'Align leading artwork and labels. Reserve trailing space for brief metadata or one named action, and let descriptions wrap.'],
    ],
    states: [
      ['Bulleted', 'Use when someone can read or complete the items in any order.'],
      ['Numbered', 'Use when order or the number of steps affects the task.'],
      ['Rows', 'Keep the description and trailing content with the item. A link or button inside a row receives focus as a distinct control.'],
    ],
    refs: [
      ['Carbon List guidelines', 'https://www.carbondesignsystem.com/building-blocks/core/components/list/guidelines'],
      ['Uber Base Web List', 'https://baseweb.design/components/list/'],
    ],
  },
  Modal: {
    choose: [
      ['Rename a project without leaving its page', 'Modal', 'Keep a short, self-contained edit in context.'],
      ['Ask someone to confirm a consequential action', 'Dialog', 'Explain the consequence and offer a clear way to cancel.'],
      ['Collect several fields across steps or compare records', 'Full page', 'Give the work and navigation enough room.'],
    ],
    rules: [
      ['Name the task and its outcome', 'Use Rename project as the title. Explain where the new name will appear only if that information helps the decision.'],
      ['Keep the action footer predictable', 'Place Cancel before the confirming action. Use equal-height actions, stack them on narrow screens, and check that both are reachable when the modal scrolls.'],
    ],
    states: [
      ['Opening', 'For a short edit, start focus at the first useful field. For a consequential decision, start on Cancel.'],
      ['Invalid entry', 'Keep the modal open and explain the correction beside the field.'],
      ['Dismissed', 'Escape and Cancel close the modal and let focus return to the trigger.'],
      ['Saved', 'Close after a successful save and show the result in the underlying workflow.'],
    ],
    refs: [
      ['Atlassian Modal dialog', 'https://atlassian.design/components/modal-dialog/usage'],
    ],
  },
  'Progress Bar': {
    choose: [
      ['Show how far a file upload has advanced', 'Progress Bar', 'Use a percentage when both completed work and the total are known.'],
      ['Show that an export is still preparing', 'Progress Bar', 'Use pending feedback when the total is unknown.'],
      ['Keep space for a project summary while it loads', 'Skeleton Loading', 'Reserve the shape of the content.'],
    ],
    rules: [
      ['Name the work in progress', 'Use Uploading the project brief or Preparing the export. Keep the status beside the operation it describes.'],
      ['Report real progress and a clear outcome', 'Use the application’s measurements. Show completion or an actionable error separately so the next step is clear.'],
    ],
    states: [
      ['Known total', 'The fill and percentage reflect the measured work. At 0% the track is empty and at 100% it is filled.'],
      ['Unknown total', 'A moving segment and a short message signal that work is running. No percentage is shown.'],
      ['Reduced motion', 'The unknown-duration state uses a static striped track. Its message continues to explain the status.'],
    ],
    refs: [
      ['Material progress indicators', 'https://developer.android.com/develop/ui/compose/components/progress'],
    ],
  },
  Radio: {
    choose: [
      ['Choose Project team or Workspace and compare both options', 'Radio', 'Keep a short, mutually exclusive set visible.'],
      ['Choose a value from a longer known list', 'Select', 'Use the native picker to save space.'],
      ['Include several independent update types', 'Checkbox', 'Allow multiple choices.'],
    ],
    rules: [
      ['Name the question once', 'Use a group label such as Who can see this project? Give similar options descriptions that explain what changes.'],
      ['Keep options easy to compare', 'Use parallel wording. Stack labels and their descriptions at one reading edge when they need room to wrap.'],
    ],
    states: [
      ['Selected', 'Selecting an option clears the previous choice in the group.'],
      ['Keyboard', 'Tab enters the group. Arrow keys move the selection among the available choices.'],
      ['Required and unanswered', 'Show one instruction beside the group, such as “Choose who can see this project.” Make it available from every affected option.'],
      ['Unavailable', 'Explain the reason if a visible option is restricted, such as an organisation-only visibility level.'],
    ],
  },
  Search: {
    choose: [
      ['Find a project in a collection by name or keyword', 'Search', 'Give the user a clear query and show the matching items.'],
      ['Choose one of a few known types, such as Research or Delivery', 'Select', 'Use a fixed set of eligible values.'],
      ['Enter a new value to save as part of a form', 'Input', 'Collect a value independently of any results.'],
    ],
    rules: [
      ['Name the scope', 'Use Search projects or Search this page. Keep the label available when the query is populated.'],
      ['Keep query and results together', 'Show a useful count or no-match message near the field. For submitted search, give the form a clear submit action.'],
    ],
    states: [
      ['Empty query', 'In live-filtered lists, show the default collection. For submitted search, explain what can be searched when that is unclear.'],
      ['Editable query', 'Clear search and Escape clear the entered text. The input retains or regains focus.'],
      ['No matches', 'Keep the query visible so it can be refined. Use explicit copy such as “No projects match this search.”'],
      ['Unavailable', 'Explain when search will be available again if the reason can help, such as while projects sync.'],
    ],
    refs: [
      ['Carbon Search guidelines', 'https://www.carbondesignsystem.com/building-blocks/core/components/search/guidelines'],
    ],
  },
  Select: {
    choose: [
      ['Choose a project type from a known list in a form', 'Select', 'Keep one value visible and open the device’s picker.'],
      ['Compare a short set of visibility choices before deciding', 'Radio', 'Show all choices and their differences at once.'],
      ['Offer commands like Rename and Archive', 'Dropdown Menu', 'Run a command on the current item.'],
    ],
    rules: [
      ['Name the value separately from the prompt', 'Use Project type as the label. For a required choice with no sensible default, start with an empty prompt such as Choose a project type.'],
      ['Keep options distinguishable', 'Put distinguishing words first and follow a meaningful order. Give the field room for expected values and check long options with the native picker on the target device.'],
    ],
    states: [
      ['Focused', 'The border sharpens at the field edge without changing the control’s size.'],
      ['Open and selected', 'The device’s native picker opens. Closing it leaves the selected value in the field.'],
      ['Missing required value', 'Show a short error below the field with the action to take, such as “Choose a project type.”'],
      ['Unavailable', 'Keep the label and current value in view and explain any restriction nearby.'],
    ],
    refs: [
      ['Carbon Select guidelines', 'https://www.carbondesignsystem.com/building-blocks/core/components/select/guidelines'],
    ],
  },
  'Skeleton Loading': {
    choose: [
      ['Load a project card with a known title and summary layout', 'Skeleton Loading', 'Reserve space for the content so the page stays stable.'],
      ['Report the progress of an upload or export', 'Progress Bar', 'Show the operation status and percentage when measurable.'],
      ['Explain that a completed request returned no records', 'Empty state', 'Give the person a meaningful result and a next step.'],
    ],
    rules: [
      ['Match the finished layout', 'Use lines for text, a block for media, and a circle for an avatar. Reserve the same space and gaps as the loaded content.'],
      ['Keep the placeholder quiet', 'Use static, subtle shapes without interaction. Name what is loading in a separate status message when the update needs to be announced.'],
    ],
    states: [
      ['Loading', 'The content region is busy and shows its placeholder shapes. The shapes themselves are decorative.'],
      ['Content ready', 'Replace the placeholders in place and clear the region’s busy state.'],
      ['Empty or failed', 'Replace the placeholder with an empty or error message and any useful next action.'],
    ],
    refs: [
      ['Atlassian Skeleton usage', 'https://atlassian.design/components/skeleton/usage'],
      ['shadcn/ui Skeleton', 'https://ui.shadcn.com/docs/components/base/skeleton'],
    ],
  },
  Slider: {
    choose: [
      ['Adjust playback volume and compare changes as you move', 'Slider', 'Show a bounded range and continuous feedback.'],
      ['Enter an exact amount, such as a budget limit', 'Input', 'Let the person type and review the precise value.'],
      ['Choose one fixed plan from a short named set', 'Radio', 'Show the options and descriptions before selection.'],
    ],
    rules: [
      ['Use a meaningful step and unit', 'Use 5% steps for playback volume if that matches the task. Show the current value and both endpoints in the same unit.'],
      ['Put the result near the control', 'Keep the value near its label. Use a matching numeric field when the task needs precise entry.'],
    ],
    states: [
      ['Adjust', 'Drag the thumb or use the arrow keys. The displayed value changes with the control.'],
      ['Jump to a limit', 'Home and End move to the first and last values allowed by the configured range and step.'],
      ['Unavailable', 'Keep the value and limits readable. Explain the restriction nearby when it matters.'],
    ],
    refs: [
      ['Material Slider', 'https://developer.android.com/develop/ui/compose/components/slider'],
    ],
  },
  Tabs: {
    choose: [
      ['Switch between Summary, Activity, and Files in one project', 'Tabs', 'Keep related views in the same context.'],
      ['Open a destination with its own URL and place in the navigation', 'Link', 'Let the browser navigate to a separate page.'],
      ['Reveal and edit one short piece of content', 'Modal', 'Focus the immediate task, then return to the original page.'],
    ],
    rules: [
      ['Name the view in a few words', 'Use Files or Activity. Put the most useful panel first and use a logical order for the rest.'],
      ['Keep panels ready and close to their labels', 'Place the panel directly below the tab list. Use immediate selection only when panel content is ready to display.'],
    ],
    states: [
      ['Selected', 'The active tab has an underline and its panel is visible. The others keep their state in the background.'],
      ['Keyboard', 'Left and Right Arrow move and select. Home and End move to the first and last available tabs. Tab proceeds to the panel.'],
      ['Unavailable', 'Disabled tabs are skipped by arrow-key navigation.'],
      ['Overflow', 'The horizontal tab list can scroll. A single long label can wrap within the available width.'],
    ],
    refs: [
      ['Carbon Tabs guidelines', 'https://www.carbondesignsystem.com/building-blocks/core/components/tabs/guidelines'],
    ],
  },
  Textarea: {
    choose: [
      ['Write project notes, a reason, or an explanation', 'Textarea', 'Support paragraphs and room to review the response.'],
      ['Enter a name or a short identifier', 'Input', 'Use one line for a compact value.'],
      ['Pick a standard reason from allowed options', 'Select', 'Keep the values consistent with a known list.'],
    ],
    rules: [
      ['Set expectations before typing', 'Name the response and use the hint to say what to include, such as decisions or follow-up tasks.'],
      ['Give the expected response enough room', 'Choose the initial row count based on the task. Leave room below the field so vertical resizing can work.'],
    ],
    states: [
      ['Focused', 'The border sharpens in place and the label remains visible.'],
      ['Resize', 'The browser’s resize handle lets people make the field taller when it is available.'],
      ['Invalid', 'Use a specific message, such as “Add a reason for archiving this project.” Keep the existing text available to edit.'],
      ['Unavailable', 'Explain why writing is locked when that affects the next step.'],
    ],
  },
  Tile: {
    choose: [
      ['Open a single project brief from a collection of destinations', 'Tile', 'Make the whole surface one link.'],
      ['Show a short summary with one action such as Reveal brief', 'Tile', 'Use a button tile for a command or a static tile for display.'],
      ['Group a project description with Edit and Archive actions', 'Card', 'Put independent controls inside a richer content group.'],
    ],
    rules: [
      ['Say what opens or happens', 'Use Read project brief or Activity report. Add only enough description to distinguish neighbouring tiles.'],
      ['Keep one action per interactive tile', 'Use artwork as a cue and reserve room for the trailing arrow. Keep labels aligned across repeated tiles and allow descriptions to wrap.'],
    ],
    states: [
      ['Link tile', 'The full tile opens one destination and provides one keyboard focus stop.'],
      ['Button tile', 'The full tile runs one command. If it is disabled, keep its label readable.'],
      ['Static tile', 'Shows a short summary without a focus stop or action arrow.'],
    ],
    refs: [
      ['Carbon Tile guidelines', 'https://www.carbondesignsystem.com/building-blocks/core/components/tile/guidelines'],
    ],
  },
  Toggle: {
    choose: [
      ['Apply Email notifications as soon as the setting changes', 'Toggle', 'Show the current On or Off state next to its setting.'],
      ['Choose whether to include a setting when saving a form', 'Checkbox', 'Leave the decision pending until submission.'],
      ['Choose a delivery method from several visible choices', 'Radio', 'Show alternatives that are mutually exclusive.'],
    ],
    rules: [
      ['Keep one stable setting label', 'Use Email notifications both when enabled and disabled. Put any explanation of the effect below it.'],
      ['Keep the setting and control on the same row', 'Align the switch at the trailing edge and let long labels wrap. Preserve the text state and thumb position in both appearances.'],
    ],
    states: [
      ['Off and on', 'Click the label or use Space when focused. Both the thumb position and On or Off text reflect the state.'],
      ['Keyboard focus', 'A visible inset outline marks the switch track without changing its size.'],
      ['Unavailable', 'Keep the current state readable, and give the reason nearby when the preference is managed elsewhere.'],
    ],
    refs: [
      ['Carbon Toggle guidelines', 'https://www.carbondesignsystem.com/building-blocks/core/components/toggle/guidelines'],
    ],
  },
}
