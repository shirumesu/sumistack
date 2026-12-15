# Feel

"Smooth", "light", and "responsive" are not opinions to be argued per screen. Each is carried by parameters that can be set once, as tokens, and checked. Agents skip this layer because nothing fails when it is missing; the product just feels generated.

The numbers here are defaults for a product that has none, drawn from Material 3, Apple's guidelines, Carbon, Fluent, Nielsen Norman Group, WCAG, and the published practice of Emil Kowalski, Rauno Freiberg, and Vercel. Where those sources disagree it says so: pick one answer for the product and record it. The project's own tokens always win.

## Adjectives

The owner's adjectives go in `design.md`, each with the parameters that carry it. Start from this table.

| Feel | Carried by |
| --- | --- |
| Light | One separating device per edge; fills close to their parent; no outline at rest; travel of 8 px or less and scale no lower than 0.96 for surfaces; exits faster than entrances; no overshoot on surfaces |
| Smooth | Every state change has a transition; all of them interruptible; one easing family; no layout shift; no loader that flashes |
| Responsive | Press feedback on pointer-down within 100 ms; state durations at the low tier (200 ms or less); no animation on frequent actions; optimistic updates |
| Calm | Neutral chrome with color only on exceptions; no looping motion; the page behind a modal dims and does nothing else |
| Precise | Everything on the grid; tabular figures; one radius per class; springs without bounce |
| Playful | Overshoot only on small elements the user moved themselves; expressive curves only on rare moments |

## Response

- **Acknowledge within 100 ms.** That is the limit for feeling instantaneous; about 1 s keeps the flow of thought; about 10 s loses attention.
- **Show the press on pointer-down**; commit on release; cancel when the pointer drags away.
- **Hover**: highlight at once. Content revealed by hover waits until the pointer rests 300–500 ms and hides only after it has been outside for as long.
- **Tooltips**: the first waits 500–700 ms; the next ones within a short window appear immediately, without animation; on keyboard focus they show at once.
- **Submenus** use a safe triangle toward the open panel, not a delay.
- **Never block input for an animation.**
- **Optimistic by default**: an action that nearly always succeeds takes effect at once and reconciles afterwards; on failure it rolls back and says so.

## Loading

These thresholds are for content the user is waiting on. The control that started the work is different: it shows its own busy state at once, and that is its acknowledgement.

| Wait | Show |
| --- | --- |
| Under about 300 ms | Nothing. Delay any indicator 150–300 ms so fast responses never flash one |
| Shown at all | Keep it at least 300–500 ms so it does not flicker |
| Up to a few seconds, layout known | A skeleton that mirrors the final layout exactly; fade the content in |
| Up to a few seconds, small or unknown | A spinner in place, inside the control that started it |
| About 10 s or more | Determinate progress, what is happening, and a way to cancel |

Sources differ on the first row: from 150 ms up to a full second before any indicator. Choose one delay and make it a token.

## Motion

**Duration by role.** Product UI rarely needs more than 300 ms.

| Role | Default |
| --- | --- |
| Press, toggle, hover, selection | 100–160 ms |
| Tooltip, small popover | 125–200 ms |
| Menu, dropdown | 150–250 ms |
| Dialog, drawer, sheet | 200–300 ms; up to 500 ms for a full-screen move |
| Exit | About three quarters of the enter, or one tier down |

**Easing.**

| Case | Curve |
| --- | --- |
| Entering, or answering the user | Decelerate (an ease-out) |
| Moving or resizing on screen | Ease-in-out |
| Leaving | Disputed. Decelerate for speed, or accelerate for surfaces that leave for good. Pick one and record it |
| Color and opacity | A gentle ease or linear; never overshoot |
| Continuous (spinner, progress) | Linear |

**Springs** suit motion driven by a gesture or likely to be interrupted, because velocity carries through. Start with no bounce. Reserve overshoot for small elements the user moved (a switch knob, a released drag), never for a surface.

**Amount.**

- Nothing enters from scale 0. Popovers and menus start at 0.9–0.97 with opacity 0 and grow from their trigger; dialogs stay centered.
- A press scales to 0.96–0.98, never below 0.95.
- **The larger the surface, the smaller the transform.** Full-size surfaces fade, with a few percent of scale at most. Never scale, slide, or blur the whole window or the page behind a modal: zoom, parallax, and motion in the periphery are what trigger motion sickness, and they are the first things platforms remove under reduced motion. Dim instead.

**When not to animate.** Seen a hundred times a day: no animation. Tens of times: nearly imperceptible. Occasional: the standard token. Actions started from the keyboard, context menus, and theme switches do not animate.

**Stagger**: 30–80 ms per item, 300 ms in total, the first few items only, never on frequent UI.

**Reduced motion**: keep the timing, replace movement and scale with opacity, keep every piece of feedback.

**Cost**: animate transform and opacity, not layout properties. On the web never write `transition: all`. In Flutter keep clips, `saveLayer`, and the `Opacity` widget out of animations. Keep blur radii small; large backdrop blur is slow.

## Continuity

- Nothing pops. Appearing, disappearing, moving, and resizing are each a decided transition or a decided cut.
- An element that persists between two views moves; it is not cross-faded as two copies.
- A surface leaves the way it came.
- Space is reserved before content arrives, so nothing jumps. Selection and hover never change a label's weight or width.
- When a filter or sort changes, the old results stay dimmed until the new ones replace them.

## Weight

Heaviness comes from boundaries and contrast more than from color.

- **One device per edge.** A surface separates from its parent by a fill step, a hairline, or a shadow. Choose one per elevation level and theme: commonly fill steps for resting surfaces, a shadow for floating ones, and a hairline only where fills and shadows cannot separate (floating surfaces in a dark theme). All three on one edge reads as a frame.
- **Check every background.** A hairline that disappears against the page becomes a pale frame once a scrim dims the page.
- **Controls at rest have no outline.** Hover changes the fill; focus adds the ring. Row siblings share one treatment.
- **Nested radii** follow inner = outer − gap.
- **Hierarchy from size and color before weight.** Small text stays regular. A selected item does not turn bold.
- **Rhythm**: space inside a group, between groups, and between sections sits on three different scale steps.
- **A color budget**: the accent marks one thing per view; status colors mark exceptions only.
- **Shadows**: one light direction, one recipe per level, low alpha, tinted rather than pure black.
- **Subtract first.** When something looks heavy, remove a device before adjusting one.
