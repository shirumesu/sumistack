# Components

The component library is the only place tokens become pixels. A screen that styles its own button has started a second library.

## Reuse Ladder

Name the element's **role** first: what it is for, not what it looks like ("pick one of a few peers", "floating panel anchored to a trigger", "confirm a destructive action"). Then search, in this order: the component index in the design docs, the shared UI directory by role words, the code for the raw API the element would call, and the screens nearest the one you are editing. Take the first rung that fits:

1. **Use.** A component with this role exists: use it as it is. If it looks wrong here, the fault is in the component or in this context; find which with the [triage](#triage), and do not restyle it at the call site.
2. **Extend.** The role matches and the difference is one the system means to have (size, tone, density): add a variant named for its purpose. A flag that one caller sets to preserve an accident is not a variant. Make the two uses identical instead.
3. **Extract.** The role exists only as inline code somewhere. The second use is the trigger: build the component from the better of the two, migrate both, and delete the inline code in this same change. An extraction that leaves the first copy behind has made three implementations out of two.
4. **Create.** Nothing has this role. Write the spec, build it in the shared directory, add it to the index.

Before hand-building a control, check for a platform primitive or a headless library already in the project that supplies its behavior (focus, keyboard, semantics, dismissal). Wrap that. A hand-rolled control owes all of it.

The report says which rung each element took and why anything is new.

## Platform Widgets Are Raw Material

A platform widget arrives with decisions nobody made: its padding, radius, border, ripple or highlight, focus ring, open and close transition, scroll physics, cursor, and whatever chrome the theme hands a menu or dialog. Used directly, those defaults become the product's design in that one spot.

- Wrap it once in the shared directory and set every state from tokens.
- Render the wrapper and look for anything you did not ask for: a themed border around your own panel, a default elevation tint, a second focus indicator.
- Put the raw API in the component's `Replaces` line and in the table below, so use sites cannot reach around the wrapper.
- Point the platform theme at the tokens as well, so a widget that slips through degrades to something near the system instead of the platform default.

## Spec Block

One block per component in `design/components.md`, at most 15 lines, in the component's final form. Write it before the code.

```text
### SegmentedControl · finished · verified 2026-03-02 (rendered: light, dark × page, panel, over media)
Role:      choose one of 2–5 peers. Not for navigation (Tabs) or on/off (Switch).
Source:    lib/ui/core/selection_controls.dart
Replaces:  SegmentedButton, CupertinoSlidingSegmentedControl
Anatomy:   trough, thumb, labels
Variants:  dense (28 high) for popovers over media
States:    selected = thumb under the label; hover = label ink; focus = ring on the trough;
           disabled = ink at the disabled alpha, thumb loses its shadow; drag = thumb follows the pointer
Motion:    thumb slides with motion.move; under reduced motion it cross-fades
Tokens:    control fill (trough), surface.raised (thumb), radius.control, elevation.raised
Keyboard:  arrows move the selection, Tab leaves; one tab stop
Contexts:  page, panel, popover over media
Gaps:      none
```

- `Role` includes what the component is not for, naming the component that is.
- An action the component performs gets its row of the action table ([flow.md](flow.md#action-table)) under `Actions`.
- `States` and `Motion` record what changes and which token drives it, not how it is coded.
- `Contexts` lists the surfaces and neighbors it has been verified on. Using it somewhere new means verifying there and adding the context.
- `Gaps` lists every item of [done.md](done.md) the component does not meet. An honest gap is worth more than an optimistic level.

## Levels and the Ledger

The first line of each block carries a level, and an index table at the top of the file lists every component with its level, gaps, and last verification:

| Level | Meaning |
| --- | --- |
| `raw` | A platform widget or inline code used directly, or a component nobody has checked. |
| `built` | Only tokens, every interaction state present. Remaining gaps are listed. |
| `finished` | The whole definition of done, verified by rendering. No gaps. |

- **The floor.** A component class (controls, floating surfaces, rows, feedback) is as finished as its lowest member, because that is the one a user notices. Nothing on a shipped screen stays `raw`.
- **Raising the floor.** When a change gives one component something its class lacks, the class has a new floor. Bring the siblings up in the same task when it is the same mechanism applied again; otherwise add the gap to each sibling's `Gaps` and report it.
- **Touching means closing.** When you edit a component for any reason, close the listed gaps your change touches.
- The ledger is what keeps earlier work from staying plain while later work gets refined. A system pass starts from its lowest levels.

## Raw to Component

```text
| Raw API | Use instead | Allowed in |
| showDialog, AlertDialog | showAppDialog, ConfirmDialog | lib/ui/core/dialogs.dart |
| <button>, <input type="checkbox"> | Button, Checkbox | src/ui/ |
```

A call to a raw API outside its allowed file is a defect, found by the project's linter where it can express the ban and by searching for each row during verification otherwise.

## Triage

Before fixing something that looks off, decide where the flaw lives. The fix belongs in the narrowest layer that is correct, for everything that layer feeds.

| The flaw is | Sign | Fix |
| --- | --- | --- |
| A missing or wrong token | The same oddity wherever that role appears | Change or add the token, re-verify its consumers |
| A one-off that should be the shared component | It differs from its siblings in ways nobody decided | Replace it with the component (ladder rungs 1–3) |
| The component | Every use shows it | Fix the component, verify every context |
| The context | The component is fine elsewhere, wrong on this surface, in this theme, or beside these neighbors | Fix the surface or the role chosen here, or add a variant with a purpose |
| Local | One screen's composition | Fix the screen |

## Changing a Shared Component

List its use sites first. Verify every context after, not only the screen that prompted the change. When a fix would need three or more components changed in different ways, stop: that is a missing token or pattern, not a patch, and the direction is decided before any of them is edited.

## Interface Rules

- Properties describe purpose (`tone: danger`), not appearance (`color: red`).
- No pass-through that lets a caller restyle the component. A caller may place it (margin, alignment, size constraints) and nothing else.
- The component owns its states and motion. Callers pass data and callbacks.
- Vary content through slots, not through a growing list of flags.
