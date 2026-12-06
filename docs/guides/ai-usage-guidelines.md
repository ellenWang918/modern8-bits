# AI usage guidelines

Use Modern8-bits to design or build a responsive web interface with an AI agent. Give the agent a clear product goal and access to the design system, then review the result together.

## Start with one flow

Tell the agent who the product is for, what the person needs to do, and how you’ll know they succeeded. Share real labels, content, and rules that affect the flow. For an existing product, point to the screen or files to change. For a new project, start with the Modern8-bits React starter.

Choose **Default** to see the Modern8-bits visual style or **Low-fidelity** to review structure and behaviour first. Appearance is independent and defaults to light. The agent should carry forward an existing presentation choice, ask if it’s open, or explain its choice if you delegate the decision.

## Build from the system

Read `USAGE.md` in the repository or starter for setup and supported components. Check Storybook for examples and the React source for implemented props and states. Use Figma for design intent and check the code before treating a Figma variant as available. Reuse existing patterns, shared components, and semantic tokens for colour, spacing, and typography.

Set `data-theme` and `data-presentation` on the same product wrapper. Keep input and selections intact when either setting changes. If the flow needs a capability the library lacks, name the gap and propose native HTML or a small extension. Explain what the fallback covers and what still needs validation.

### Dividers and explanatory text

- **Group with spacing, alignment, and headings first.** Use a divider when it helps people tell navigation from content, track a row in a dense table, or recognise a change in context that the layout alone leaves unclear.
- **Give each sentence a job.** Use clear labels and action names. Add explanatory text when it communicates a requirement, an outcome, or a recovery step. Remove copy that repeats a heading, label, or visible state. Preserve accessible names, task instructions, status feedback, and validation messages.

In component documentation, use spacing between “When to use it” and “Playground”. The Playground heading and its Theme and Variant controls give people a place to start. Add a hint when an example has a prerequisite or a step people might miss.

## Example · Categorise an expense

Say whether each expense can have one category or several. For one, use a Radio group. For several, use a Checkbox group. Give the group a visible label and show a clear validation message when someone tries to save without a required selection. Use the Category Selection story to check keyboard behaviour and feedback. If the preview uses in-memory data, tell the reviewer that selections reset on refresh.

## Review the result together

- **Try the complete flow.** Use a narrow viewport and a wider one. Try the keyboard and check focus, labels, selection, and error messages.
- **Check dividers and explanatory text.** Remove a line or sentence if the grouping, next action, and feedback are still clear without it.
- **Switch modes with data entered.** Try Default and Low-fidelity in both light and dark. Check that text and state cues stay clear and that entered values survive each switch.
- **Show what was verified.** The agent should run the relevant build and story checks, then report what changed, what passed, and what remains untested or still needs a decision.

## Prompt to give your agent

```text
Use Modern8-bits to build [flow] for [person or role]. They need to [task]. It’s complete when [observable result]. Start from [starter or existing screen/files]. Use [real content and rules].

Use [Default or Low-fidelity] with [light or dark]. Ask me about presentation if I leave it open. Use light if I leave appearance open.

Read USAGE.md. Check the source for supported props. Reuse existing components, patterns, and tokens. Flag any library gap and propose a fallback.

Use spacing and headings to group content. Add dividers and helper text only when they clarify a boundary, action, requirement, or feedback.

Keep entered data when presentation or appearance changes. Check keyboard use, narrow and wide layouts, and all four mode combinations. Tell me what you verified and what still needs review.
```

Inspired by [Atlassian’s Rovo UI AI Interaction Guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines).
