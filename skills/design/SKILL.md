---
name: design
description: "Design engineering for product UI. Use before writing or changing anything people see or operate in an app: a screen, component, state, flow, spacing, animation, theme, or a visual or interaction fix, however small, including when the request only says that something looks off, feels slow, or gets stuck. Also use to unify, audit, review, or raise the quality of an app's UI, interactions, or component library, to design a new look or theme, and to set up design tokens or design docs. Settles purpose and behavior before looks, builds through the product's own tokens and shared components, and checks the result by rendering it, so the app stays consistent instead of drifting one request at a time. Brings no visual style of its own. Not for stripping AI-generated tells from finished screens (deslop)."
---

# Design

An agent meets a product's UI one request at a time, and each request gets a locally reasonable answer: a second dialog beside the first, 180 ms here and 320 ms there, one slow request that greys out a whole panel. No single change is wrong, and the product still ends up uneven. So make every decision once, in a named place, and let every screen use it.

The look and the feel come from the product's design docs and its **owner**, the person you work for. The **user** is whoever uses the product.

## Order of Decisions

How it looks comes near the end. Work down the table; a later answer never repairs an earlier one that is missing, and "make this look better" often turns out to be 2 or 4.

| | Decide | Read when the change |
| --- | --- | --- |
| 1 | **Purpose.** What does the user come here to do, what must they see first, what can go? | |
| 2 | **Flow.** What happens at once, while it runs, when it fails, when they change their mind or come back? | adds or touches an action, a wait, an error, or a shortcut: [flow.md](references/flow.md) |
| 3 | **States and content.** None, one, too many, broken, very long. | creates or changes a component: [done.md](references/done.md) |
| 4 | **Structure.** What belongs together, what contains what, what lines up? | adds a panel or page, or moves, nests, or spaces anything: [layout.md](references/layout.md) |
| 5 | **Appearance.** Which existing role does each color, size, and shape take? | needs a value no role covers, or changes a token: [tokens.md](references/tokens.md) |
| 6 | **Motion and effects.** What does each one tell the user? | animates, shows loading, or answers "heavy", "slow", "stiff": [feel.md](references/feel.md) |

"It looks good" answers only 5 and 6. A design is mature when all six have an answer you can point to, and the same question elsewhere in the product gets the same answer.

Read only the files whose condition holds. New text in an existing component, or an existing component in an obvious place, needs none.

## Where a Decision Lives

| Layer | Holds | Rule |
| --- | --- | --- |
| Tokens | Every measurable decision, named by role | Values exist here and nowhere else |
| Components | Every element that appears twice, with its states, motion, and keyboard behavior | The only place tokens become pixels |
| Patterns | How components combine and how actions behave: page templates, forms, feedback, waiting, undo | Written once, reused by screens |
| Screens | Composition and content | No literal values, no state styling, no one-off motion |

A change lands in the lowest layer that owns the decision. "This dialog opens too slowly" is a token or component fault until proven local: fix it there and every dialog improves. The design docs mirror these layers.

## Pick the Mode

- **Change** (default): some UI is asked for, or something in it is wrong. Steps below.
- **System pass**: unify, polish, audit, raise quality. Steps below.
- **New look**: nobody has decided what it should look like (a new area, a redesign, a theme, an effect). Prototype outside the product first: [explore.md](references/explore.md).
- **Bootstrap**: no design docs or no token layer. Do it first, only as deep as the task needs: [system.md](references/system.md#bootstrap).

## Change

Keep these as a checklist. A step may shrink to a line; it may not vanish without a word in the report.

1. **Load.** Read the design docs' index, the decisions already accepted and rejected, the token source, and the specs of the components in play. Project rules outrank this skill. Where code and docs disagree, code wins and the doc gets fixed. Save a baseline before the first edit:

   ```shell
   node "<this skill's directory>/scripts/census.mjs" <ui source dirs> --tokens <token files> --json > <temp dir>/census.json
   ```
2. **Settle the flow.** Take each action through six probes: it is slow, it fails, it is pressed again, another one is started, the user leaves, the user returns.
3. **Place it.** Name the role of each element, search for a component with that role, and take the first that fits: use it, extend it with a variant that means something, extract the inline copy on its second use, or create it in the shared directory. When you extend, extract, or create, read [components.md](references/components.md). List the use sites of every shared part you change; all of them get verified.
4. **Specify, then build.** For a new or changed component, write what it is for, its states, actions, tokens, and contexts before the code; that is what you verify against. Wrap a platform widget before using it: its defaults are decisions nobody made.
5. **Sweep.** The reported fault is a sample. Search for the same cause, the same role built another way, the same literal, and the same action offered elsewhere, and fix those too. When a component gains something its siblings lack, bring the siblings up or record the gap.
6. **Verify, fix, repeat** until everything holds: the analyzer and `census.mjs` with `--compare <temp dir>/census.json` pass; you have looked at renders of the component in every state and of whole screens before and after, in every theme; the six probes hold against a fake backend. How to do that without taking over the screen: [verify.md](references/verify.md).
7. **Record.** Update specs, gaps, and decisions in the same change ([system.md](references/system.md) says what goes where).

### Example

> "The sync button in settings keeps spinning and I can't do anything."

The local answer is a timeout on the spinner. The process finds more:

- **Flow.** Slow: 20 seconds with no way to stop. Another: switching sync off and on leaves the old request holding the button. Again: a click on the disabled button falls through to its row, and the row switches syncing off.
- **Layer.** Two causes: requests cannot be cancelled (the sync store), and rows let clicks through their controls (the row component). Neither is the spinner.
- **Build.** Every run can be stopped, a new one replaces it, and the row component absorbs clicks around its controls.
- **Sweep.** Three more rows with the same hole; four more waits without a way out, sign-in among them. Fixed the same way.
- **Verify.** With a backend that never answers: stop, off and on, leave and return, each asserted. Before and after renders of settings are identical at rest.
- **Record.** In `patterns.md`: a new action replaces the one under way; busy locks only itself.

## System Pass

1. **Measure.** Run the census and save its JSON. List the shared components, what each one lacks, and the raw platform calls that bypass them.
2. **Look.** Render each component class side by side in every theme. A lineup shows imbalance that no single screen does.
3. **Audit through four lenses**: flow, system, layout, finish. One read-only subagent per lens with the brief in [audit-brief.md](references/audit-brief.md), and you check every cited line before acting. Counting literals alone leaves the flows broken.
4. **Split by authority.** Bringing code into line with the documented system needs no approval. Changing what the product looks like does, unless it was asked for: show before and after, recommend, wait.
5. **Work bottom-up**: tokens and the lint rules that guard them, components, patterns and flows, screens. Verify each layer before the next. The census falls, never rises.
6. **Record** gaps closed, gaps left, and findings declined with the reason.

## Judgment

- **Name the reason.** Say which of the six decisions a change serves. "It looks better" is not one.
- **Subtract before adding.** A fill step, a hairline, and a shadow on one edge are three devices doing one job. Most polish that fails is an effect added where one was already working.
- **Lighter before different.** What the owner calls too strong gets softer, not replaced.
- **Findings are hypotheses.** Check a reviewer's, a linter's, or a checklist's claim against the code and a render. Recorded decisions outrank it.
- **Three nudges mean a missing decision.** The same value adjusted three times, or one fix that needs three components changed in three ways: stop and settle the token or pattern first.
- **No silent gaps.** A state not built, a sibling not migrated, a check not run: fix it, or say so in the docs and the report.

## Gotchas

- A component that looks right on a panel can vanish on the page: a trough filled with the page color leaves only its inner shadow. Check it on every surface it sits on.
- A hairline around a floating surface turns into a pale frame once a scrim dims the page behind it.
- A wrapped platform widget still paints what the theme gives it; a menu's themed border can draw a ghost frame around your own panel.
- A shared component can pass every state sheet and still break the screen that stretches it: a trailing button stops short of the edge, a banner touches the panel below. Look at whole screens.
- Anything focusable that exists only while a sibling has focus traps Tab: focus moves to it, the sibling blurs, it disappears, focus falls back.
- Greying out a whole panel while one thing works feels safe and gets reported as "stuck". Lock only what is working.
- Scaling or blurring the page behind a dialog reads as the window lurching. Dim it.

## Report

Lead with what was asked for, then what the system needed:

```text
Request:      <what was built, at which layer, and why there>
Flow:         <what each action does while it runs, when it fails, how it is stopped or undone>
System:       <used / extended / extracted / created, and why anything is new; use sites; siblings fixed>
Verified:     <static | rendered: states, themes, screens | probes | motion> with what each showed
Not verified: <3 to 6 specific things for a person to try>
Docs, gaps:   <what was recorded and what is still open>
Census:       <use-site literals before → after>
```
