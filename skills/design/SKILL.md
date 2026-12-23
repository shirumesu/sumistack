---
name: design
description: "Design engineering for product UI: a process that takes an interface from purpose to finished, and builds and keeps a design system. Use before writing or changing anything people see or operate in an app: a screen, component, state, flow, spacing, animation, theme, or a visual or interaction fix, however small, including when the request only says that something looks off, feels slow, or gets stuck. Also use to set up a design system, tokens, or design docs, to design a new look or theme, and to unify, audit, review, or raise the quality of an app's UI. Designs every element through its whole life (appear, hover, press, busy, done, failed, unavailable, leave), not only at rest; brings starter values for spacing, radius, type, color, and motion for products that have none; and checks the result by rendering and using it. Not for stripping AI-generated tells from finished screens (deslop)."
---

# Design

Left alone, an agent designs a screenshot: every element at rest, with good data, on a quiet day. People meet all the rest: the press, the wait, the failure, the fortieth item, the second dialog that does not match the first. This skill is the process for designing that too, from the first token to the last exit, and for keeping it one system while the product grows.

The look and the feel come from the product's design docs and its **owner**, the person you work for. The **user** is whoever uses the product.

## Expect These Faults in Your First Version

| Fault | How it shows | What prevents it |
| --- | --- | --- |
| **Unfinished**: the most common, and the most costly | Nothing happens on press. A busy button takes a second click. The list has no empty, slow, or failed form. A panel fades in and simply vanishes. A long name pushes the date out of the row | [An element's life](#an-elements-life), decided before the code |
| **Uneven** | 13 px beside 14, 180 ms beside 320. A second dialog written next to the first. The old version still in use on two screens | [One home per decision](#where-a-decision-lives), and the sweep |
| **Generated** | Everything in a card, a tinted icon tile on each, a gradient, a pill for every fact, three sentences where one word does | Purpose before looks; [generated.md](references/generated.md) |

## An Element's Life

Decide what an element does at every stage of its life before you write its code. How it looks at rest is one line of ten.

| Stage | It answers | A Save button |
| --- | --- | --- |
| **Appear** | Where did this come from? | With its form; the room for it was already there |
| **Rest** | What is it, and how much does it matter? | The one filled button in view, 32 high, "Save changes" |
| **Notice** | Can I act on it? | Hover: one step darker. Keyboard focus: a 2 px ring |
| **Press** | Did it take my touch? | On pointer-down, within 100 ms: darker again, scale 0.97. It acts on release; sliding off cancels |
| **Work** | Is it happening, and can I stop it? | No second run. After 200 ms a spinner takes the label's place at the same width. Everything else stays usable |
| **Succeed** | Did it work? | A check for 1.5 s, then the label. No toast: the user is looking right here |
| **Fail** | What went wrong, and what now? | The label comes back. Beside it: what failed, and that the text is kept. Pressing again retries |
| **Stay** | What is true now? | Nothing to save: dimmed to 40 %, no hover, no press |
| **Change** | Does it hold with real content? | The longest translation fits on one line |
| **Leave** | Where did it go, and can I have it back? | With its form, faster than it came |

- **Between the stages** lies most of the quality. Each step from one to the next is a decided transition or a decided cut, and can be turned round midway without a jump.
- **An empty line is a stage nobody decided.** Write "does not apply" with the reason instead.
- **A class lives one life.** Press feedback given to one button is owed to all of them.

What each stage owes, and ready lives for fields, switches, tabs, rows, menus, dialogs, toasts, lists, pictures, and dragging: [lifecycle.md](references/lifecycle.md). The numbers: [parameters.md](references/parameters.md), and as a page that shows them, [starter.html](assets/starter.html).

## Where a Decision Lives

| Layer | Holds | Rule |
| --- | --- | --- |
| Tokens | Every measurable decision, named by role | Values exist here and nowhere else |
| Components | Every element that appears twice, with its whole life | The only place tokens become pixels |
| Patterns | How components combine and how actions behave: forms, lists, feedback, undo, page templates | Written once, reused by screens |
| Screens | Composition and content | No literal values, no state styling, no one-off motion |

A change lands in the lowest layer that owns the decision. "This dialog opens too slowly" is a token or component fault until proven local: fix it there and every dialog improves. The design docs mirror these layers ([system.md](references/system.md)).

## Pick the Mode

- **Change** (default): some UI is asked for, or something in it is wrong. Steps below.
- **Build**: a design system is asked for, or the product has none. Nine phases, each with a gate: [build.md](references/build.md). A small request in such a product gets phases 1 to 3 for the area it touches, then Change.
- **System pass**: unify, polish, audit, raise quality. Steps below.
- **New look**: nobody has decided what it should look like. Prototype outside the product first: [explore.md](references/explore.md).

## Change

Keep these as a checklist. A step may shrink to a line; it may not vanish without a word in the report. Read a reference when its condition holds; new text in an existing component needs none.

1. **Load.** The design docs' index, the decisions already accepted and rejected, the token source, the specs of the components in play. Project rules outrank this skill. Where code and docs disagree, code wins and the doc gets fixed. Save a baseline before the first edit:

   ```shell
   node "<this skill's directory>/scripts/census.mjs" <ui source dirs> --tokens <token files> --json > <temp dir>/census.json
   ```
2. **Settle purpose and flow.** What did the user come for, what must they see first, what can go? "Make this look better" often turns out to be this. Then take each action through six probes: it is slow, it fails, it is pressed again, another one is started, the user leaves, the user returns. *Adds or touches an action, a wait, or an error: [flow.md](references/flow.md).*
3. **Place it.** Name each element's role, search for a component with that role, and take the first that fits: use it, extend it with a variant that means something, extract the inline copy on its second use, or create it in the shared directory. List the use sites of every shared part you change. *Extends, extracts, or creates: [components.md](references/components.md). Adds a panel or page, or moves, nests, or spaces anything: [layout.md](references/layout.md). Adds a screen or a section: [generated.md](references/generated.md). Opens or announces something, and it could be a menu, a dialog, or a toast: [which surface](references/lifecycle.md#which-surface).*
4. **Write its life.** The ten stages, in the component's spec, with token names for values. You verify against this. *Creates a component or changes a stage: what the stage owes and its class in [lifecycle.md](references/lifecycle.md). The product has no value for it: [parameters.md](references/parameters.md), named by [tokens.md](references/tokens.md). It moves, or was called heavy, slow, or stiff: [feel.md](references/feel.md).*
5. **Build** in the layer that owns it, all stages in one go. Wrap a platform widget before you use it: its defaults are decisions nobody made.
6. **Sweep.** The reported fault is a sample. Search for the same cause, the same role built another way, the same literal, and the same action offered elsewhere, and fix those too. Delete what the change replaced. When a component gains something its siblings lack, bring them up or record the gap.
7. **Verify, fix, repeat** until [done.md](references/done.md) holds. The analyzer, `census.mjs --compare`, and `gaps.mjs` are clean or explained; you have looked at a render of every stage, and of whole screens before and after, in every theme; you have used the real thing: pressed, pressed twice, made slow, made to fail, reached by keyboard. How, without taking over the screen: [verify.md](references/verify.md).
8. **Record** specs, coverage, and decisions in the same change.

### Example

> "The sync button in settings keeps spinning and I can't do anything."

The local answer is a timeout on the spinner. The process finds more:

- **Flow.** Slow: 20 seconds and no way to stop. Another: switching sync off and on leaves the old request holding the button. Again: a click on the disabled button falls through to its row, and the row switches syncing off.
- **Life.** Work had a picture (the spinner) but no behavior; Fail and Stay had neither.
- **Layer.** Requests cannot be cancelled (the sync store), and rows let clicks through their controls (the row component). Neither is the spinner.
- **Sweep.** Three more rows with the same hole, four more waits with no way out, sign-in among them. Fixed the same way.
- **Verify.** Against a backend that never answers: stop, off and on, leave and return. Settings at rest looks the same before and after.
- **Record.** In `patterns.md`: a new action replaces the one under way; busy locks only itself.

## System Pass

1. **Measure.** Census and gaps, saved. List the components in the coverage table ([build.md](references/build.md#coverage-table)), its cells still empty.
2. **Look.** Render each class of components side by side in every theme; a lineup shows what no single screen does. Tick the stages you saw work.
3. **Audit** through one lens at a time (flow, system, layout, life, look), one read-only subagent each, with the brief in [audit-brief.md](references/audit-brief.md). Check every cited line yourself before acting.
4. **Split by authority.** Bringing code into line with the documented system needs no approval. Changing what the product looks like does, unless it was asked for: show before and after, recommend, wait.
5. **Work bottom-up**: tokens and their guards, components, patterns, screens. Finish one component before the next; ten half-raised ones are no better than before.
6. **Record** what was closed, what is left, and what was declined and why.

## Judgment

- **Name the reason.** What does this tell the user, or let them do? "It looks better" is not one.
- **Subtract before adding.** A fill, a hairline, and a shadow on one edge are three devices doing one job.
- **Lighter before different.** What the owner calls too strong gets softer, not replaced.
- **Findings are hypotheses.** Check a reviewer's, a script's, or a checklist's claim against the code and a render. Recorded decisions outrank it.
- **Three nudges mean a missing decision.** The same value adjusted three times: stop and settle the token or pattern.
- **The first version is a draft.** Look at it as a stranger would, name its three weakest places, fix them, look again.
- **No silent gaps.** A stage not built, a sibling not migrated, a check not run: fix it, or say so.

## Gotchas

- A component that looks right on a panel can vanish on another surface: an opaque gray button disappears on a gray dialog. Give controls a see-through fill, and check every surface.
- A hairline around a floating surface turns into a pale frame once a scrim dims the page behind it.
- A wrapped platform widget still paints what the theme gives it, and keeps its minimum size: a short label in a button with a least width stops short of the edge the others end on.
- A shared component can pass every state sheet and still break the screen that stretches it. Look at whole screens.
- Anything focusable that exists only while a sibling has focus traps Tab.
- Greying out a whole panel while one thing works feels safe and gets reported as "stuck".
- A control that disables itself on press loses the focus, and a keyboard user is back at the top of the page. Mark it busy instead.
- The timer that brings a label back after success also fires over the next run, or after the component is gone. Clear it.
- A hover style on a touch screen stays on after the tap. On the web, put hover behind `@media (hover: hover)`.
- On the web, an element's own `display` beats the hidden state of a closed popover or dialog: out of sight, and still in the Tab order.

## Report

Lead with what was asked for, then what the system needed:

```text
Request:      <what was built, in which layer, and why there>
Life:         <per new or changed element: stages built, stages that do not apply and why>
System:       <used / extended / extracted / created, and why anything is new; use sites; siblings fixed>
Verified:     <static | rendered: stages, themes, screens | used: what was tried> with what each showed
Not verified: <3 to 6 specific things for a person to try>
Left open:    <empty cells, declined findings, decisions that wait for the owner>
```
