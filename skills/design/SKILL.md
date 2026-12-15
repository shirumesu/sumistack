---
name: design
description: "Design engineering for product UI: build and change interfaces through the product's design system (role-named tokens, shared components with written specs, a definition of done for every state, rendered verification), so the app stays consistent and evenly finished instead of drifting one request at a time. Use before writing or changing any user-facing UI (a screen, component, state, animation, visual or motion fix), and when asked to unify, audit, review, or raise the quality of an app's UI or component library, or to set up its design docs. It carries no visual style of its own. Not for stripping AI-generated tells from finished screens (deslop)."
---

# Design

An agent meets a product's UI one request at a time, and each request gets a locally reasonable answer: a second dialog written beside the first, 180 ms here and 320 ms there, the newest panel polished while last month's list keeps the platform defaults. No single change is wrong, and the product still ends up uneven. Taste applied per request does not fix this. Engineering does: every visual decision is made once, in a named place, and every screen consumes it.

This skill is that process. It has no style of its own; the look and the feel come from the product's design docs and its owner.

## Four Layers

| Layer | Holds | Rule |
| --- | --- | --- |
| Tokens | Every measurable decision, named by role: color, type, space, size, radius, elevation, opacity, motion, timing | Values exist here and nowhere else |
| Components | Every element that appears twice, with all its states, motion, and keyboard behavior | The only place tokens become pixels |
| Patterns | How components combine: page templates, forms, lists, feedback, loading | Written once, reused by screens |
| Screens | Composition and content | No literal values, no state styling, no one-off motion |

A change lands in the lowest layer that owns the decision. "This dialog opens too slowly" is a token or component fault until proven local: fix it there and every dialog improves. Patching the use site is how the product drifted.

The design docs mirror the layers and are the product's memory between sessions. Their files, formats, and size limits: [system.md](references/system.md).

## Pick the Mode

- **Change** (default): the user asks for some UI: a screen, an element, a state, a fix.
- **System pass**: the user asks to unify, polish, audit, or raise quality, or a Change turned up debt it could not absorb.
- **Bootstrap**: there are no design docs or no token layer. Do it first, at the depth the task affords: [system.md](references/system.md#bootstrap).

## Change

Scale each step to the change. Composing existing components, with no new token and no component touched, makes steps 3 and 8 a line each ("nothing to record"); a new component or a changed token gets every step in full. A step may shrink. It may not be skipped without saying so.

1. **Load the system.** Read the design docs' index, the decisions log (what the owner already accepted and rejected), the token source, and the spec of each component in play. The project's own rules outrank this skill; code outranks docs where they disagree, and the doc gets fixed. With no design docs, do the light bootstrap for the area you touch and carry on. Save a census baseline before editing:

   ```shell
   node "<this skill's directory>/scripts/census.mjs" <ui source dirs> --tokens <token files> --json > <temp dir>/census.json
   ```
2. **Place the change.** For each visible element the request implies, name its role, then walk the reuse ladder in [components.md](references/components.md): use, extend, extract, create. Name the token every new value takes; a value without one gets a role or joins an existing role ([tokens.md](references/tokens.md)). When a shared component or token changes, list every use site: that is the blast radius, and all of it gets verified.
3. **Spec first.** For each component you create or change, write or amend its spec block before the code: role, anatomy, variants, states, motion, tokens, keyboard, contexts. List the states the change can show, from [done.md](references/done.md). The spec is what you verify against. Where the project has no place for design docs, the spec goes in your report ([system.md](references/system.md#where-they-live)).
4. **Build at the right layer.** Values in tokens, behavior and states in the component, composition on the screen. Wrap a platform widget before using it; its defaults are decisions nobody made.
5. **Finish it.** Run the definition of done in [done.md](references/done.md) on every component you created or changed. Each item is decided and built, or marked not applicable with a reason. Tune the result against the product's stated feel with [feel.md](references/feel.md).
6. **Sweep.** Search for the same role built another way, the same raw API at other use sites, the same literal elsewhere, and migrate them. When your change gives one component something its siblings lack (press feedback, a loading state, a focus ring), the class has a new floor: bring the siblings up in this task when the fix is the same mechanism, otherwise write each gap in the ledger. Never leave the difference unrecorded.
7. **Verify.** Climb the ladder in [verify.md](references/verify.md): static checks (including the census with `--compare <temp dir>/census.json`, which must not rise), rendered state sheets you look at, interaction, motion, then a short list for a person. Render before you report; reading your own code is not looking at the result. A rung you could not climb is named in the report.
8. **Record.** Update specs, ledger, and decisions in the same change. Changelog and commit follow the project's conventions.

## System Pass

1. **Measure.** Run the census ([tokens.md](references/tokens.md#census)) and save its JSON. Rebuild the component index: each component's level and gaps, plus counts of raw API uses that bypass it.
2. **Look.** Render each component class side by side in every theme (all controls, all floating surfaces, all rows) and compare heights, radii, fills, borders, and motion. Imbalance shows in a lineup that no single screen reveals.
3. **Rank by reach.** A wrong token reaches every screen, a primitive reaches every composite, a screen reaches itself. Classify each flaw with the triage in [components.md](references/components.md#triage) so it is fixed in the layer that owns it. In a large app, give one read-only subagent per area the [audit brief](references/audit-brief.md), then open the cited lines yourself before acting.
4. **Split by authority.** Bringing code into line with the documented system needs no approval. Changing what the product looks like (a token value, a component's look or motion) is the owner's call when the request did not ask for it: show before and after renders, recommend, and wait.
5. **Work bottom-up.** Tokens, then primitives, then composites, then patterns, then screens, so each fix propagates before the layer above is judged. Verify per layer; the census must fall, never rise.
6. **Record.** Levels, gaps closed and gaps left, decisions. Report the census before and after.

## Judgment

- **Subtract before adding.** A fill step, a hairline, and a shadow on one edge are three devices doing one job. Most "polish" that fails is an effect added where one was already working.
- **Lighter before different.** A treatment the owner calls too strong gets softer, not replaced.
- **Every effect earns its place.** State what it communicates (separation, affordance, feedback, continuity). An effect with no answer is decoration; leave it out, and decline with the reason when asked to add everything at once.
- **A review is a list of hypotheses.** Findings from another model, a linter, or a checklist get checked against the system and a render before they are applied. Recorded decisions outrank them.
- **Stop when the patch turns into a direction.** The same value nudged three times, or one fix that needs three components changed in three ways, means a token or a pattern is missing. Decide that first.
- **No silent gaps.** A state you did not build, a sibling you did not migrate, a check you could not run: each is fixed, or written in the ledger and in the report.

## Report

Keep the request and the sweep apart, so the owner sees what was asked for and what the system needed:

```text
Request:    <what was built, at which layer>
Reuse:      <per element: used / extended / extracted / created, and why anything is new>
System:     <tokens and components changed, their use sites, siblings migrated>
Verified:   <static | rendered: which states, themes, contexts | interaction | motion> with what each showed
Not verified: <what needs a person, as 3 to 6 specific things to try>
Docs:       <specs, ledger, decisions updated; or where they would go and why they were not written>
Gaps:       <recorded in the ledger, or "none">
Census:     <use-site literals before → after>
```

## Gotchas

- A component that looks right on a panel can vanish on the page: a trough filled with the page color leaves only its inner shadow. Verify on every surface it sits on, in every theme.
- A hairline that separates a surface from the page turns into a pale frame once a scrim dims the page behind it.
- A wrapped platform widget still paints what the theme gives it; a menu's themed border can draw a ghost frame around your own panel. Render the wrapper, do not trust the code.
- Anything focusable that exists only while a sibling has focus traps Tab: focus moves to it, the sibling blurs, it disappears, focus falls back. Walk the keyboard path.
- Motion on a large surface costs more comfort than it buys. Scaling or blurring the page behind a dialog reads as the window lurching; dim it.
- A rule in memory ("extract on second use") does not produce the behavior. The inventory search, the ledger, and the census do; run them.
