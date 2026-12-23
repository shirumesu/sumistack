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

One block per component in `design/components.md`, at most 20 lines, written before the code and kept in its final form. Its middle is the element's life; an empty stage is a stage nobody decided.

```text
### SegmentedControl · verified 2026-03-02 (rendered: light, dark × page, panel, over media)
Role:      choose one of 2–5 peers. Not for navigation (Tabs) or on/off (Switch).
Source:    lib/ui/core/selection_controls.dart
Replaces:  SegmentedButton, CupertinoSlidingSegmentedControl
Variants:  dense (28 high) for popovers over media
Life:
  appear   – with its panel
  rest     trough in control fill; the thumb lies under the chosen label
  notice   hover: ink of the unselected labels; focus: ring on the trough
  press    label darkens on pointer-down; the thumb follows a drag
  work     the choice shows at once, saving runs behind it
  succeed  – the choice is the message
  fail     the thumb goes back; the reason appears under the control
  stay     chosen = thumb; unavailable = dimmed, thumb loses its shadow
  change   labels are never cut; more than 5 becomes a select
  leave    – with its panel
Motion:    thumb slides with `move`; reduced motion: it cross-fades
Tokens:    control fill, raised, radius.control
Keyboard:  one Tab stop, arrows move the choice
Contexts:  page, panel, popover over media
```

- `Role` includes what the component is not for, naming the component that is.
- `Life` says what the user sees and which token drives it, not how it is coded. Values: [parameters.md](parameters.md). What each stage owes: [lifecycle.md](lifecycle.md).
- An action with more to it than one line gets its row of the action table ([flow.md](flow.md#action-table)).
- `Contexts` lists the surfaces and neighbors it has been verified on. Using it somewhere new means verifying there and adding the context.

## Coverage

The index at the top of `components.md` is the coverage table: a row per component, a column per stage, a tick only for what was seen to work ([format](build.md#coverage-table)). A component is **raw** when it is a platform widget nobody wrapped, **finished** when no cell is empty.

- **The floor.** A class of components (controls, floating surfaces, rows, feedback) is as finished as its lowest member, because that is the one a user notices. Nothing on a shipped screen stays raw.
- **Raising the floor.** When a change gives one component something its class lacks, the class has a new floor. Bring the siblings up in the same task when it is the same mechanism applied again; otherwise the gap goes into each sibling's `Left` cell and the report.
- **Touching means closing.** When you edit a component for any reason, close the gaps your change touches.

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
