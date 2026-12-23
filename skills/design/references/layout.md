# Layout

How things are grouped, inset, aligned, and nested. Spacing that is typed by feel looks right alone and wrong beside its neighbor. Spacing that follows from the container is right everywhere.

## Nesting Tree

Before you change spacing, write the tree for the screens in question, outermost first, with the numbers the code has now:

| Level | Inset (l / t / r / b) | Gap between children | Radius | Where |
| --- | --- | --- | --- | --- |
| page | 24 / 8 / 24 / 32 | 24 | – | `PageScroll` |
| › panel | 16 | 8 | 12 | `Panel` |
| › › row | 8 / 8 | – | 4 | `ListRow` |

Most faults are visible in the table before anyone looks at a pixel: one class of container with three insets, an inside looser than its outside, an inner corner rounder than the gap allows, a number off the scale.

## Insets

- **An inset belongs to the container class.** Page gutter, panel, hero panel, dialog, menu, and row each have one, as a token role. A new container takes the role of its class; it does not pick a number.
- **Outside is looser than inside.** The gap between two panels is not smaller than the padding within them, or content sits closer to a stranger than to its own edge. Within a group < between groups < between sections.
- **Look at the result, not the number.** Line height adds space above and below text, so equal numbers can look unequal. Center a heading in its bar by where the glyphs land.

## One Line

Inside one container, everything starts on the same vertical line and ends on another: heading, rows, separators, table columns, notes.

- **A row with its own hover fill sticks out.** Give its container the inset minus the row's padding, so the fill extends outward and the row's content stays on the line.
- **A text button aligns by its word**, an icon button by its glyph, not by its invisible box. Offset the box by its own padding.
- **Check the trailing side.** It goes wrong most often, because flexible children leave slack nobody sees in the code. Render it.
- **Panels side by side** share heading height and baseline.

## Nested Corners

- Inner radius = outer radius − gap, so both arcs share a center. Compute it with one helper that has a floor; never type it.
- When the gap is as large as the outer radius or larger, the corners no longer relate: the inner element keeps the radius of its own class.
- **Continuous corners** (squircles) are a product-wide decision, not a detail. They differ from an arc by about 2% of the radius, a quarter of a pixel at 12, so they pay off on large radii only; and every clip, border, focus ring, and shadow has to follow on every platform the product ships on, or two shapes mix. Decide once and record the answer either way.

## Rendered Sizes

The number in the theme is not always the size on the screen: platform density, minimum touch targets, and text scale change it. Measure the rendered heights of the controls once, write them in `foundations.md`, and match row siblings against those.

## Fit

Decide for each text and each region what gives way.

- **Text**: wrap, or cut with a way to read the rest (a tooltip that appears only when the text really is cut, on hover and on focus). A control's own label is never cut: put long values outside the segmented control or tab.
- **A region that scrolls says so** with an edge fade or a visibly cut item, on both axes. A mouse without a horizontal wheel cannot scroll sideways, so the action that must be reachable stays outside the scrolling part.
- **A label that changes** ("Check", "Checking 9/40") reserves its widest form, so its neighbors stay put.
- **Narrow windows**: write which column yields first, and at what width.

## Attachments

A message, helper text, or banner stands next to what it is about: closer to that than to anything else, touching neither. Placed above its subject it carries the space below itself; placed below, the space above. Make the two placements variants of the component, or every caller will invent a margin.

## Rank

- **One role per heading level**: page, section, panel, row. A page title set in the section size makes the page read as a fragment.
- **One primary action per view.** On an empty or failed page the only useful action is that primary, and looks like it.
- **Two devices are enough** to rank neighbors: size and color, or size and weight.
