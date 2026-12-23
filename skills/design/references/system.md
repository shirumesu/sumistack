# The Design Docs

The docs are what one session leaves for the next. Without them every session re-derives the system from whichever screens it happens to open, and derives it differently. They work only while they stay short enough to be read whole, so each kind of fact has one home: **code owns values; the docs own roles, rules, decisions, and gaps.**

## Where They Live

- The project already has design docs (in the repository, a memory store, an exported wiki): use those and keep their file names. Add only what is missing.
- It has none: create them where the project keeps documents meant for agents. With Sumistack memory that is the `design/` folder of the project's memory (`~/.agents/sumistack-memory/projects/<project>/design/`), which follows the memo skill's rules: every file opens with a `description` line, and session start lists the folder. Put them in the repository only when the project's instructions say design docs belong there.
- Instructions from the project or the owner about where documents may be written outrank this file. When they leave no place (no existing design docs, no location for agent documents, a rule against adding docs to the repository), do not invent one: put what you would have recorded (spec blocks, decisions, gaps) in your report and ask the owner once where design docs should live.
- Check that the project's standing instructions or memory point at the index, so UI work in a later session starts from it.

## Files

```text
design/
  design.md             index: feel, principles, decisions, map          at most 150 lines
  foundations.md        what each token is for, and the rules between tokens
  components.md         inventory, specs, ledger, raw-to-component table
  patterns.md           compositions and behavior rules
  screens.md            per screen: purpose, priority, exceptions         at most 10 lines a screen
```

One folder holds all of it, and `design.md` is the way in: it says what each other file is for, so a later session opens one file and knows where to go next. Design knowledge scattered over a dozen sibling notes is found by nobody.

### design.md

- **Feel.** Two to four adjectives the owner chose, each followed by the parameters that carry it, taken from the table in [feel.md](feel.md#adjectives). "Light: no outline at rest, travel at most 8 px, exits one tier faster than entrances" can be checked; "light" cannot.
- **Principles.** At most seven. Each decides between two reasonable options ("content is colorful, chrome is neutral"). A principle nobody could disagree with decides nothing; delete it.
- **Decisions.** A dated log, newest first, of what the owner accepted and rejected:

  ```text
  2026-03-02 · rejected · page behind a dialog scales and blurs · "feels like the window is shaking" · owner
  2026-03-02 · accepted · floating surfaces in the light theme have shadow only, no hairline · read as a white frame on a dimmed page · owner
  ```

  Write a correction at the level of the component class it applies to, with the owner's words. Rejected entries are never pruned: they are what stops the next session, or the next outside review, from proposing the same thing.
- **Map.** Where the token source and the shared components live in code, which lint rules guard them, the commands for the census and for rendering state sheets, and the other doc files.

### foundations.md

One role table per token category, then the relations that must hold between tokens ([tokens.md](tokens.md#relations)).

```text
## Motion
| Token | Use for | Not for |
| state | hover, press, toggle, selection | anything that moves across the screen |
| surfaceEnter | menus, popovers, dialogs, drawers appearing | page transitions |
| surfaceExit | the same surfaces leaving | |
Relations: surfaceExit is shorter than surfaceEnter. One role, one duration-and-easing pair.
```

Name the token; write a number only where a rule needs one. A value copied into the doc is a second source of truth that will be wrong after the next tuning pass.

### components.md

The index, one spec block per component, and the table of raw APIs that must not be called at use sites. Formats: [components.md](components.md#spec-block).

### patterns.md

Rules for compositions that recur, each with its threshold: how actions behave (the rules of [flow.md](flow.md#rules) this product adopts, and where it differs); when feedback is a toast, inline text, or a dialog; confirm versus undo; which loading treatment at which wait; what an empty state offers; when validation runs; page templates and their spacing. A rule here is cited by screens, never restated.

### screens.md

Per screen: what it is for, what is primary on it, and each exception it takes from the system with the reason. Nothing that the code or a component spec already says.

## Keeping Them Small

- Write rules, exceptions, and reasons. Delete any sentence that restates what the code does.
- One home per fact; other places link to it.
- A spec block is at most 15 lines. A file past about 400 lines (in Sumistack memory, 16,000 characters) splits by component class into a subfolder with its own index, listed in `design.md`.
- Before you write a fact into a doc, read it in the code. A number carried over from the old doc or from memory is how drift gets a second life.
- Update the docs in the same change as the code. When a doc and the code disagree, the code wins: fix the doc and say so in the report.
- Prune on every system pass: specs of deleted components, exceptions that no longer exist, gaps that were closed.

## Bootstrap

For a project with no design docs or no token layer. The aim is to write down the system the code already implies, not to invent one.

1. **Measure.** Run the census on the UI source ([tokens.md](tokens.md#census)). List the shared UI directory. Count calls to each raw API the product uses for dialogs, menus, buttons, inputs, lists, and tooltips.
2. **Find the system already there.** In each category the dominant cluster of values is the scale; name each step by its role. Strays map to the nearest step. An inline pattern that appears twice is a component not yet extracted.
3. **Ask the owner only what the code cannot say**: the feel adjectives, and approval for any change they will see.
4. **Write the docs.** `design.md` with the feel (marked "inferred" until confirmed), principles that the code demonstrably follows, and the map; role tables; the component index with honest levels (most start at `raw` or `built`).
5. **Land the token layer** when it is missing: define tokens at the current dominant values, so nothing changes on screen, then migrate use sites one category at a time. `census --compare` shows the count falling.
6. **Match the depth to the task.** For a small request in an undocumented project, do steps 1 and 2 for the area you touch, start the docs with what you learned, and say what remains. Do not hold a small request hostage to a full bootstrap, and do not skip the bootstrap for a system pass.
