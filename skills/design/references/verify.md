# Verify

UI code that compiles has told you nothing about how it looks or feels. Most design faults (a control invisible on one background, a frame that appears only under a scrim, a focus trap, a jump when an animation is interrupted) cannot be seen in a diff and are obvious in a render. Climb the ladder below, cheapest rung first, and keep a line of evidence per rung for the report.

[1 Static](#1-static) · [2 Render](#2-render) · [3 Interact](#3-interact) · [4 Motion](#4-motion) · [5 Person](#5-person) · [Platform notes](#platform-notes) · [Evidence](#evidence)

None of rungs 1 to 4 needs the owner's screen. Do not launch or drive the running app unless they have allowed it; rendering off-screen is the default.

## 1. Static

- The project's analyzer, type check, and linter.
- `census.mjs --compare` against the baseline saved before the change: no category rises ([tokens.md](tokens.md#census)).
- `gaps.mjs` over the files you touched, or over the UI folders in a system pass. It lists places where a stage of life is probably missing (hover without press, a click target the keyboard cannot reach, a handler that does nothing, a dropped error, an icon with no name) and signs of generated design. Every line is a candidate: open it. It cannot see what is missing everywhere, so an empty list proves nothing.

  ```shell
  node "<this skill's directory>/scripts/gaps.mjs" <files or dirs> [--only <rule>...] [--top <n>]
  ```
- A search for every raw API in the component table outside its allowed file.
- Token arithmetic with a throwaway script: contrast of every text and mark color on every surface it is used on; nested radii; target sizes; exit no longer than enter.
- Motion smells by search: `transition: all`, scale from 0, animated layout properties, a transition with no reduced-motion branch, a duration literal, a stagger whose delay times count exceeds its budget.

## 2. Render

Build a **state sheet** for each component you touched: one image with every stage of its life from the spec, pinned so that nobody has to hover, repeated for each theme and each surface it sits on. [starter.html](../assets/starter.html) shows one way to pin stages on the web. For a screen, render it at the narrow and wide widths with real content, plus its loading, empty, and error states.

Then look at the images. Check:

- Row siblings: equal heights, radii, fill and border treatment.
- Edges: no double border, no frame, no surface that vanishes into its parent.
- One picture per line of the spec's `Life`. Every stage distinguishable from rest and from the others; disabled readable as disabled; the focus ring visible and unclipped.
- Text: nothing clipped or overflowing at the longest string and at large text scale.
- Dark theme: layers get lighter as they rise, in the same order as the light theme.
- Against the spec block: every state and context it lists is on the sheet.

### Before and After

For any change to a token or a shared component, and for every system pass, render **whole screens**, not only the component, from the code before your change (a temporary worktree of the base commit) and after it: same content, same size, every theme. Put each pair side by side in one image and look at every pair.

- Compute the pixel difference first. Identical images need no second look; a difference where you expected none is a finding.
- Read each pair for what no code review shows: a trailing button that no longer reaches the edge, a banner touching the panel below it, a title one level too small, a row that grew by two pixels and moved everything under it.
- Sort what changed into meant, side effect to fix, and side effect to keep and report.
- Where the owner must judge a visible change, show them the pair.

When the project has a component gallery or visual regression suite, add the states there and use it. When it has none, build the harness outside the repository unless the owner wants one kept.

When nothing on the machine can render the UI (no browser automation, no test runner, no simulator), do not install tooling unasked. Say the rung was not climbed, make rung 1 carry more (read every state's style rule against the spec, run the token arithmetic), and move this rung's checks to the list for a person.

## 3. Interact

Drive the component headless and assert on what happens:

- **Keyboard walk**: Tab through the surface and record the focus order. It follows the visual order, reaches every action, never returns to the element it just left, and never lands on something invisible. Escape closes; focus returns to the trigger.
- **Pointer**: down shows pressed, up commits, leaving before up cancels. A disabled control does nothing.
- **Flow**: with a fake backend you can hold, fail, and release, take each action through the six probes in [flow.md](flow.md#six-probes): slow, fails, again, another, leaves, returns. Assert what the user sees at each point, and that a late answer changes nothing. Then the whole life of the control in one go: press, wait, done, press again; press, wait, failed, press again.
- **Data**: an empty response, a partial one, and a very long one; each state from the definition of done appears.
- **Environments**: text scale at 200%, the narrowest window, reduced motion on, each theme.

## 4. Motion

A still image cannot show motion, and motion is where "smooth" is won or lost.

- **Frame strip.** Step the clock through a transition and capture it at the start, a quarter, half, three quarters, and the end, under normal and reduced motion. Check that it starts from the trigger or the right origin, progresses in one direction without overshoot it was not meant to have, and that properties stay in step.
- **Read the values.** At each step, read the animated property (scale, offset, opacity) and the total duration, and compare them with the tokens in the spec.
- **Interrupt.** Reverse the transition at about 30% and 70%. The value just after the reversal continues from the value just before it: no jump, no restart, no stacked animation. Trigger it five times quickly; it settles in the right state.
- **Slow motion**, for a person or a recording: play at a tenth of the speed and step frame by frame.
- **Cost**, when scrolling, large lists, blur, or long animations changed: measure dropped frames in a profile build on real hardware, not in debug.

## 5. Person

What is left can only be felt: speed at real time, trackpad gestures, the weight of an effect on a real display. Hand the owner three to six specific things to try, each naming where to go and what to watch for. An owner who is running the app themselves gets this list instead of a launched instance.

## Platform Notes

| | Web | Flutter | SwiftUI | Compose |
| --- | --- | --- | --- | --- |
| Token layer | CSS custom properties or the Tailwind theme | `ThemeExtension` and constants | A tokens value in the environment; asset-catalog colors | A theme object in a `CompositionLocal` |
| States | `:hover`, `:active`, `:focus-visible`, `:disabled`, `aria-*` | `WidgetState` and `WidgetStateProperty` | `ButtonStyle` (`configuration.isPressed`), `isEnabled`, `onHover`, `@FocusState` | `InteractionSource` |
| Reduced motion | `prefers-reduced-motion` | `MediaQuery.disableAnimationsOf` | `accessibilityReduceMotion` | The system animator duration scale |
| Render off-screen | Playwright screenshots of a gallery or harness page | `flutter test` with `matchesGoldenFile` and `--update-goldens` | swift-snapshot-testing | Roborazzi or Paparazzi |
| Themes and modes | `page.emulateMedia({ colorScheme, reducedMotion, contrast, forcedColors })` | Pump the widget under each `ThemeData` and `MediaQueryData` | Snapshot with trait overrides | Preview or test parameters |
| Step an animation | Pause every entry of `document.getAnimations()` and set its `currentTime` | `tester.pump(duration)` | | The test rule's `mainClock` |
| Keyboard walk | `page.keyboard.press('Tab')`, then read `document.activeElement` | `tester.sendKeyEvent(LogicalKeyboardKey.tab)`, then read the primary focus | XCUITest | Compose test key input |
| Accessibility checks | axe (`@axe-core/playwright`) | `meetsGuideline(textContrastGuideline)`, tap-target and label guidelines | `performAccessibilityAudit` | `enableAccessibilityChecks()` |
| Slow motion | The DevTools Animations panel | `timeDilation` | The simulator's Slow Animations | The developer animator scale |

Things that bite:

- **Playwright** `toHaveScreenshot` fast-forwards animations by default, which is right for state sheets and wrong for frame strips: for a strip, set each animation's `currentTime` yourself and take plain screenshots.
- **A hidden browser tab or pane draws no frames.** Timers run on, so transitions look stuck half way and closed surfaces look open. Count `requestAnimationFrame` calls first; at zero, bring the page into view or set each animation's `currentTime`.
- **Web timings** can be read from the page instead of the source: `document.getAnimations()` gives each running transition's computed duration and easing.
- **Flutter tests** draw text as blank boxes until you load the real fonts with `FontLoader`, and paint shadows as solid blocks until `debugDisableShadows = false`. Set `tester.view.physicalSize` and `devicePixelRatio` for the sheet size.
- **Flutter without touching the project**: a scratch package outside the repository that depends on the app by `path:` (copy the app's lockfile) can render any of its widgets, and its tests and images never land in the repository.
- **A matrix's largest axis scale** hides a 2D scale, because the untouched z axis stays at 1. Read the x or y component.
- **Golden and screenshot baselines** differ across operating systems and font renderers. Compare images made on one machine.

## Evidence

```text
Static:    analyzer clean; census 412 → 388, no category rose; gaps in the touched files 9 → 2, both opened and meant; 0 raw API hits
Render:    SegmentedControl sheet: 7 stages × light, dark × page, panel (viewed, matches the spec; 3 stages do not apply)
Interact:  Tab order title bar: search → theme → back → …, no repeat; Escape returns focus to the trigger
Motion:    dialog enter 250 ms, scale 0.960 → 1.000 monotonic; reversal at 75 ms continues within 0.002
Person:    list of 4 things to try
```

Say which rungs you did not climb and why. "Not rendered" is information; an unqualified "verified" is not.
