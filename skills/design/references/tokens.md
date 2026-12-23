# Tokens

A token is a decision with a name. "Fast here, slow there" is what a product looks like when its decisions have no names: each use site typed a number that seemed right that day. Values to start from, when the product has none: [parameters.md](parameters.md).

## What Gets a Token

| Category | Roles to expect | Notes |
| --- | --- | --- |
| Color | surface levels, ink levels, accent, status, state layers, borders, scrim | Per theme; never a hue name. Controls over photos and video are a second set of roles that ignores the theme |
| Type | display, title, body, label, caption | Size, line height, and weight travel together as one role |
| Space | a stepped scale; one inset per container class (page, panel, dialog, menu); page foot | One scale for padding, margin, and gap |
| Size | control heights, icon sizes, thumbnail sizes, minimum target | As rendered: density can shrink what the theme asks for |
| Radius | control, card, floating surface, pill | By element class, not by number |
| Elevation | resting, raised, floating, modal | One shadow recipe (and, in dark themes, one fill or edge) per level |
| Border and opacity | hairline width; disabled, scrim, and state-layer alphas | |
| Motion | duration, easing or spring, travel distance, scale amount, stagger | Named by purpose: state change, surface enter, surface exit, move |
| Timing | hover and tooltip delay, dwell, auto-hide, debounce | These decide feel as much as animation does |
| Layer | z-order | A fixed, named order; never a bare number |
| Layout | breakpoints or window classes | |

## Tiers

1. **Scale.** The raw steps (`space4`, `gray200`, `duration2`). Used only inside the token source.
2. **Role.** What a value is for (`surface.raised`, `motion.surfaceEnter`, `ink.secondary`). This is the interface that components and screens consume, and where theming happens.
3. **Component.** Only where a component needs a value no role covers, aliased to a role when it can be. Use sparingly; a system with thousands of component tokens has hidden its literals behind names.

## Naming

Name by purpose, never by value or appearance: `motion.surfaceEnter`, not `duration250`; `surface.raised`, not `lightGray2`. The name must stay true after the value changes. Follow the project's existing naming scheme and the platform's theme mechanism.

## Rules

- **Same number is not same meaning.** Two places join one token because they answer the same question, not because both say 12. Merged by number, they part again at the next change; and one role with two meanings cannot be tuned.
- **A private constant on a screen is a token in hiding.** The second screen that needs it will not find it. Put it in the token source, or in the component that owns it.
- **A new value needs a role nothing covers.** Try the existing roles first. Two roles that differ by less than a person can perceive (about 20% in duration, 2 px in space, 3% in lightness) are one role.
- **Tune at the token.** When a token feels wrong in one place, either the wrong role was chosen there (pick the right one) or the token is wrong everywhere (change it and re-verify every consumer). A local override is an exception: write it in the component's spec with the reason.
- **Three nudges mean a missing step.** The same space or time adjusted three times and still off is a scale without the right step, or a role used for the wrong job. Stop nudging and fix the token set.
- **Derive, do not retype.** An inner radius is the outer radius minus the gap; an exit is the enter one tier down. Compute them from tokens.
- **Keep tiers few**: three to six durations, three or four easings, about ten space steps, three to five radii, three to five elevation levels. Mature systems stay in this range (Carbon has six durations, Fluent eight, SwiftUI three spring presets). More steps than a person can tell apart is drift with names.
- **Literals that may stay at a use site**: 0 and 1, arithmetic on tokens, sizes dictated by content (an image's aspect ratio), and the internal shape of a one-off illustration or keyframe, as named constants inside that component.

## Relations

The rules between tokens are what "balanced" means. Check them whenever a token changes, and in every system pass.

- **Motion.** An exit is no longer than its enter. State changes are shorter than surfaces, surfaces shorter than full-screen moves. One role has one duration-and-easing pair. The parts of one component animate as one family.
- **Elevation.** Shadow order, z-order, and scrim order agree. One light direction. Blur grows with level.
- **Radius.** Inner radius = outer radius − gap, not below the smallest step ([layout.md](layout.md#nested-corners)). One element class, one radius.
- **Space.** Inside a group < between groups < between sections, each at least one scale step apart.
- **Type.** Neighboring roles differ clearly in size (a ratio of about 1.125 to 1.2) or in weight. At most two weights among the words of one region; the labels of its controls may add a third.
- **Color.** Text reaches 4.5:1 on every surface it is used on (3:1 for large text and for non-text marks). State layers keep one order of strength: hover < focus ≤ pressed < dragged.
- **Row siblings.** Controls that sit in one row share height, radius, fill treatment, and border treatment. A text field with an outline beside a filter button without one is two systems in one row.

## Census

`scripts/census.mjs` counts the design literals typed at use sites, so drift is a number instead of an impression. It needs Node.js 22 or newer and reads Dart, CSS and its preprocessors, JS and TS (including JSX, Vue, Svelte, Astro, HTML, and Tailwind arbitrary values), Swift, and Kotlin.

```shell
node "<this skill's directory>/scripts/census.mjs" <ui source dirs> --tokens <token files or dirs>
node ".../census.mjs" <dirs> --tokens <...> --json > <temp dir>/census.json      # baseline, outside the repository
node ".../census.mjs" <dirs> --tokens <...> --compare <temp dir>/census.json     # exit 1 if any category rose
```

Pass only UI code: timers in network or storage code are not design values. Per category it prints the use-site count, the distinct values with their frequency, the strays (values used once or twice, with file and line), and the files holding the most literals. Read it this way:

- **Values** show the scale the code already implies: the dominant cluster is the token set, whatever the docs claim.
- **Strays** are the drift: each one maps to a token, becomes a recorded exception, or reveals a missing role.
- **Files** say where a migration starts.
- **Compare** is the ratchet: a change may lower a count and must not raise one. Save the baseline before you edit, and compare over the same paths; the script refuses anything else.

It works on source text with regular expressions and will both miss and over-count. Open the cited line before acting on it. Categories: `duration`, `wait` (the same literals above one second: dwell, auto-hide, repeat), `easing`, `color`, `radius`, `space`, `font-size`, `font-weight`, `shadow`, `opacity`, `scale`, `z-index`; `--only` limits the report and `--top` lengthens the lists.

## Enforcement

A check beats a sentence: the next session has not read the docs, and it does run the linter. Where the project's linter can express the rule, propose the rule; adding it changes the project's tooling, so it is the owner's call unless you were asked to set it up.

1. Ban the raw API or the literal everywhere except the folder that wraps it. The message names the replacement ("use AppDialog from ui/core/dialogs"), so whoever trips it is told what to do.
2. Migrate until the rule passes. Do not start with a list of ignored violations.
3. Plant one violation, see it fail, remove it. A rule that never fired may not be wired up.
4. An exception sits on its line with the reason.
5. Bare numbers are mostly beyond a linter (a width can be content). They belong to the census.

| Stack | Rules that catch literals and raw APIs |
| --- | --- |
| CSS | Stylelint `declaration-strict-value` (listed properties must use a variable), `color-no-hex`, `declaration-property-value-allowed-list` |
| JS, React | ESLint `no-restricted-syntax` and `no-restricted-imports`; eslint-plugin-react `forbid-elements` and `forbid-component-props` |
| Tailwind | eslint-plugin-tailwindcss `no-arbitrary-value` |
| Flutter | dart_code_linter `no-magic-number`, `ban-name`, `avoid-banned-imports`; an analyzer plugin for project-specific bans |
| Swift | SwiftLint `custom_rules` (regex) and `no_magic_numbers` |
| Kotlin, Compose | detekt `MagicNumber`; a custom Android Lint detector that maps raw components to the design system's |

Where no linter fits, `census --compare` and a search for each raw API in the component table are the check.
