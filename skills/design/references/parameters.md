# Starter Parameters

One coherent set of values for a product that has none yet. The project's own tokens always win; do not "correct" a working system towards this page.

[starter.html](../assets/starter.html) holds these values as CSS in a light and a dark theme, and shows buttons, fields, a switch, segments, rows, a menu, a toast, a dialog, and a region of data at each stage that can be pictured; its two Save buttons run through work, success, and failure. Open it to see what the numbers look like. Tooltip, tabs, drawer, and dragging are not in it: build them from the values here. On the web, copy its token block and the components you need (its names carry their kind: `enter` is `--time-enter`); elsewhere, write the same roles in the platform's own form. Leave its last block and the pinning script behind: they only serve the sheet.

[Space and size](#space-and-size) · [Type](#type) · [Corners](#corners) · [Color](#color) · [Depth](#depth) · [States](#states) · [Motion](#motion) · [Timing](#timing) · [Layout](#layout) · [Sources](#where-these-come-from)

## First, Identity

Seven choices make the product look like itself. Everything after them can be taken as it is. An untouched default here is the look of nobody in particular, so decide each one with a reason from the product or the owner, and record it.

| Choice | Range | Moves |
| --- | --- | --- |
| Accent hue | One hue that means "act here" or "chosen" | Primary fill, selection, focus ring, links |
| Neutral tint | None, warm, or cool; chroma up to about 0.01 | Every gray |
| Typeface | The system's, or one family with a reason | All text |
| Corner | 4 strict, 8 neutral, 12 soft | All radii: small = half, panel = one and a half |
| Control height | 28 dense, 32 desktop, 44 touch | Density everywhere |
| Tempo | × 0.8 brisk, × 1, × 1.2 calm | All durations together |
| Depth | Fills, lines, or shadows as the main way to separate | Which device panels use |

## Space and Size

Steps, on a 4 px grid: **4 8 12 16 24 32 48 64**, plus 2 and 6 inside small controls.

| Role | Comfortable | Dense |
| --- | --- | --- |
| Icon to label | 8 | 6 |
| Between related items | 8 | 4 |
| Between groups, between fields | 16 | 12 |
| Inside a panel | 16, a hero panel 24 | 12 |
| Inside a dialog | 24 | 16 |
| Page gutter | 24, on a phone 16 | 16 |
| Between sections | 32–48 | 24 |

| Size | Small | Medium | Large | Touch |
| --- | --- | --- | --- | --- |
| Control height | 28 | 32 | 40 | 44–48 |
| Its side padding | 8 | 12 | 16 | 16 |
| Icon in it | 16 | 16 | 20 | 24 |

`hitTarget`: 24 at least for a pointer, 44 for touch (48 on Android). Controls in one row share one height.

## Type

| Role | Size / line | Weight | Dense | Phone |
| --- | --- | --- | --- | --- |
| Caption | 12 / 16 | 400 | 11 / 16 | 12 / 16 |
| Body | 14 / 20 | 400 | 13 / 20 | 16 / 24 |
| Label (controls) | 14 / 20 | 500 | 13 / 20 | 16 / 24 |
| Title (panel, dialog) | 16 / 24 | 600 | 15 / 20 | 18 / 24 |
| Heading (page) | 20 / 28 | 600 | 17 / 24 | 24 / 32 |
| Display | 24 / 32 | 600 | 20 / 28 | 28 / 36 |

Reading text: 65 characters a line, about 40 in Chinese or Japanese, line height 1.5–1.7. When the font ships only regular and bold, use those two and let size and ink do the ranking. Small CJK text stays regular.

## Corners

| Element | Radius |
| --- | --- |
| Badge, checkbox, menu item | 4 |
| Button, field, menu, toast | 8 |
| Panel, card, dialog | 12 |
| Switch, avatar, count | Full |

Inner = outer − gap, never below the small radius. When the gap is as large as the outer radius, the two are independent.

## Color

Lightness is OKLCH, so one ladder serves every hue. The hex columns are the sheet's hues (accent 255, neutral 255 at chroma 0.005) for platforms without OKLCH; for another hue, change it in the sheet and read the computed colors.

| Role | Light | | Dark | |
| --- | --- | --- | --- | --- |
| Page | 96.5 % | `#F1F4F7` | 16 % | `#0C0D0F` |
| Panel | 100 % | `#FFFFFF` | 21 % | `#17181B` |
| Floating | 100 % | `#FFFFFF` | 26 % | `#222426` |
| Control fill | ink at 9 % | | ink at 12 % | |
| Line between things | ink at 12 % | | ink at 12 % | |
| Boundary of a field | 62 % | `#848689` | 58 % | `#787A7D` |
| Quiet ink | 48 % | `#5C5E60` | 74 % | `#A9ABAE` |
| Ink | 24 % | `#1E1F22` | 94 % | `#E9EBEE` |
| Accent fill, white label | 52 %, chroma 0.16 | `#1467C2` | the same | `#1467C2` |
| Accent as text | 46 %, chroma 0.16 | `#0055AE` | 80 %, chroma 0.1 | `#92C1FD` |
| Selected fill | accent at 10 % | | accent at 30 % | |
| Failed, destructive | 51 %, 0.19, hue 27 | `#BA1E20` | 76 %, 0.13, hue 25 | `#F98F87` |
| Destructive fill, white label | 52 %, 0.19, hue 27 | `#BE2323` | the same | `#BE2323` |
| Warning | 49 %, 0.1, hue 70 | `#84550F` | 82 %, 0.13, hue 80 | `#F0BA59` |
| Done, healthy | 48 %, 0.12, hue 150 | `#197037` | 80 %, 0.13, hue 150 | `#7CD591` |

With these values every accent hue reaches 4.5:1 for text and 3:1 for boundaries on all three surfaces. After any change, compute it again; do not judge it by eye. The last four are for states only. In the dark theme, higher is lighter.

## Depth

| Level | Light | Dark |
| --- | --- | --- |
| Panel | its fill, nothing else | its fill, nothing else |
| Chosen part of a control | `0 1px 2px` at 10 % | the same |
| Menu, tooltip, toast | `0 2px 4px -2px` at 10 %, `0 6px 16px -2px` at 14 % | the same, and a line: white at 10 %, since a shadow hardly shows |
| Dialog | `0 8px 16px -6px` at 14 %, `0 20px 40px -8px` at 22 % | the same, and the line |
| Scrim | black at 40 % | the same |

## States

| State | Value |
| --- | --- |
| Hover | 8 % towards the ink; on a filled accent, towards black. Large areas 5 % |
| Pressed | 14 %. Large areas 10 % |
| Selected | A lasting fill, and a second cue |
| `focusRing` | 2 px, 2 px outside; inside when a parent would clip it |
| `disabledAlpha` | 0.4 |
| Dragged | The floating shadow, 0.9 opaque |

## Motion

| Role | Time | Used for |
| --- | --- | --- |
| `press` | 100 ms | The press, the shrink |
| `state` | 150 ms | Hover, toggle, selection, color |
| `enter` / `exit` | 150 / 100 ms | Tooltip, menu, popover |
| `enterLarge` / `exitLarge` | 250 / 200 ms | Dialog, drawer, toast |
| `move` | 200 ms | Something that changes place or size on screen |

| Curve | Value | For |
| --- | --- | --- |
| Standard | `cubic-bezier(.2, 0, 0, 1)` | Entering, moving, answering |
| Leave | `cubic-bezier(.3, 0, 1, 1)` | Leaving for good |
| Linear | | Spinners, progress |
| Spring | no bounce; response 0.3 s | Anything a finger or pointer lets go of |

| Amount | Value |
| --- | --- |
| `pressScale` | 0.97, only on small things |
| `enterScale` | 0.96 for menus and dialogs. Drawers and pages do not scale |
| `travel` | 8 px |
| Stagger | 30 ms an item, 200 ms in all |

Reduced motion: scales become 1, travel becomes 0, fades stay.

## Timing

| Role | Value |
| --- | --- |
| `tooltipDelay` | 500 ms; the next one within 300 ms at once |
| Card on hover | Opens after 300 ms, closes 300 ms after leaving |
| `loaderDelay` / `loaderLeast` | 200 / 400 ms |
| `successHold` | 1.5 s |
| `toastStay` | 5 s; 8 s with an action such as undo |
| Search while typing | 200 ms for a server, none for local data |
| Long press | 500 ms |

## Layout

Breakpoints 640, 768, 1024, 1280. Sidebar 240–256, folded 48–64. Content at most 1280 wide. Dialog 400 to confirm, 512 for a form. Menu at least 128. Tooltip at most 280. Row 40, two lines 56–64, table row 40 (dense 32). 16 px between a floating surface and the window's edge, 4–8 px from its trigger.

## Where These Come From

Compiled from the published tokens of Material 3, Fluent 2, Carbon, Radix, shadcn/ui, Tailwind, Primer, Atlassian, Polaris, and Spectrum, Apple's guidelines, WCAG 2.2, and the published practice of Vercel and Emil Kowalski. Most systems agree on the 4 px grid, 14/20 body, 32 px desktop controls, and 100–300 ms. They differ here, so treat these as choices:

| Value | This page | Range seen |
| --- | --- | --- |
| Radius of a control / dialog | 8 / 12 | 3–full / 8–28 |
| Leaving curve | accelerate | accelerate in Material, Fluent, Carbon, Atlassian; decelerate in Emil Kowalski's practice |
| Press scale | 0.97 | 0.95–0.98 in practice; no large system publishes one |
| Tooltip delay | 500 ms | 0–1500 ms |
| Loader delay | 200 ms | 150–1000 ms |
| Disabled | 0.4 | 0.3–0.5 |
| Pressed layer | 14 % | 10–12 % in Material; more is needed where the control does not also shrink |
