# An Element's Life

What each stage owes, then ready lives for the usual classes of element. Names in `code` are roles from [parameters.md](parameters.md); a project's own tokens replace them.

[What each stage owes](#what-each-stage-owes) · [Which surface](#which-surface) · [Button](#button) · [Text field](#text-field) · [Switch, checkbox, radio](#switch-checkbox-radio) · [Tabs](#tabs-segmented-control) · [Row, card](#row-card-that-opens-something) · [Menu, select](#menu-select-popover) · [Tooltip](#tooltip-hover-card) · [Dialog, drawer](#dialog-drawer) · [Toast](#toast-banner-notice) · [List, page of data](#list-grid-page-of-data) · [Picture](#picture) · [Dragging](#something-that-can-be-dragged)

Write the life into the component's spec before the code. Leave no line empty: a stage that does not apply says so, with its reason.

## What Each Stage Owes

**Appear**

- It comes from somewhere: a menu from its trigger, a row into its place in the list, a page from the thing that was clicked. Nothing grows from a point; start at `enterScale` or `travel` away, and fade.
- Room for it was there before it came. Nothing already on screen jumps.
- What is there when the page opens does not perform an entrance.
- A surface that takes over takes the focus.

**Rest**

- It looks like what it is: things that act look different from things that only inform.
- One device separates it from its parent: a fill, a line, or a shadow.
- The area that takes the pointer is at least `hitTarget`, even where the drawing is smaller.

**Notice**

- Hover answers at once, and only for pointers that can hover. It changes the fill or the ink, never the size, the weight, or the position: the target must not move away from the pointer.
- Nothing needed is shown on hover alone. Row actions also show on focus and on touch.
- Focus is a ring (`focusRing`) for the keyboard, visible on every surface and never clipped by a scrolling parent.

**Press**

- It shows on pointer-down, not on release. It acts on release, and not when the pointer has slid off.
- Small things shrink (`pressScale`) and darken. Wide things such as rows and cards only darken; shrinking them shakes the page.
- Enter and Space give the same answer as the pointer.
- Two quick presses are one action.

**Work**

- The press itself is acknowledged at once. A spinner waits `loaderDelay`, then stays at least `loaderLeast`.
- The control keeps its size and its accessible name while it shows progress.
- It locks itself and nothing else. It offers a way to stop when it can take longer than a few seconds.
- It shows the shape of what is coming when that is known, and a spinner in the control when it is not. Past ten seconds it shows how far it is, or at least what it is doing.

**Succeed**

- When the result is in view, the result is the message. Otherwise a mark stays where the user is looking for `successHold`.
- A toast is for results that happen somewhere else, or that can be undone.

**Fail**

- What was shown ahead of the answer goes back.
- Beside the thing that failed: what failed, why in the user's terms, and what to do. Retry repeats that step only.
- Everything typed is still there. The message leaves when its cause does.

**Stay**

- Selected, hovered, and focused look different from one another, and selected is told by more than color. The label's weight does not change, or its neighbors move.
- Unavailable is dimmed (`disabledAlpha`), takes no hover, press, or focus, and says why where that would puzzle. Read-only is not unavailable: it stays readable and can be copied.
- When several hold, one order decides: unavailable, busy, pressed, hovered, rest. The focus ring is drawn on top of any of them.

**Change**

- Content: the longest realistic text and a third more, one unbroken word, nothing at all, a missing picture.
- Count: none, one, the usual, too many.
- New data over old, a new filter, a new order: the old stays, dimmed, until the new is there, and only what differs moves.
- Numbers that tick use figures of equal width.

**Leave**

- It goes the way it came, faster, and cannot be operated on its way out.
- What closes the gap moves; it does not jump.
- Focus goes to the trigger, or to the next item in the list; never to nowhere. Scroll position stays.
- It can be brought back (undo) when the user made it go.

## Which Surface

Take the first line that fits. One product answers each question the same way everywhere.

| The user needs | Use |
| --- | --- |
| The name or a one-line explanation of a thing | Tooltip |
| To choose one action or value | Menu, select |
| To read or adjust something small beside its trigger, and go on | Popover |
| To answer before anything else can happen | Dialog: short, one question |
| To look at or edit one item and keep the list in view | Drawer, or a side panel |
| To do longer work with a place to come back to | Page |
| To learn that something failed, or what is wrong here | Text beside it |
| To learn that something ended elsewhere, or to undo | Toast |
| To know about a condition that lasts (offline, expired) | Banner, until it is over |

A dialog does not open a second dialog. What needs one is a page, or steps inside the first.

## Lives by Class

Only what differs from the rules above. The Save button in SKILL.md is the model for buttons.

### Button

| Kind | Adds |
| --- | --- |
| Icon button | A name for assistive technology and a tooltip after `tooltipDelay`. Square, as high as its neighbors |
| Toggle (mute, favorite) | Shows the new state on release and saves behind it. On differs from off by shape as well as color |
| Destructive | The verb and the object on it. Never the default button. Undo where possible, else a confirmation |
| Opens a menu | Stays in the pressed fill while the menu is open |
| Link | Looks like a link at rest, not only on hover. Leaves the app: says so |

### Text field

| Stage | |
| --- | --- |
| Rest | The label stays outside and in view; a placeholder is an example, not a label. The boundary reaches 3:1 |
| Notice | Hover strengthens the boundary. Focus brings the ring and keeps the text where it was |
| Work | Checking against a server shows inside the trailing edge; typing goes on |
| Fail | On leaving the field, not at each key; it clears as soon as the text is valid. The message has a line reserved for it, and says how to fix it |
| Stay | Invalid, read-only, and unavailable are three looks |
| Change | Paste works. Long text scrolls to the caret. A clear button appears once there is something to clear |
| Leave | Text typed and not committed counts as a change |

### Switch, checkbox, radio

| Stage | |
| --- | --- |
| Rest | A switch acts at once, a checkbox waits for its form. The label is part of the target |
| Press | The knob stretches or the box darkens before the value changes; a switch can be dragged |
| Work, Fail | The new value shows at once. When saving fails it goes back and says why, beside the row |
| Stay | A parent of mixed children has its own third look |

### Tabs, segmented control

| Stage | |
| --- | --- |
| Notice | Only the unselected ones answer hover. One stop for Tab, arrows inside |
| Press, Stay | The marker moves from the old one to the new (`move`); the view changes at the press, not when the marker arrives |
| Work | The new tab is selected at once and shows its own loading. Going back finds the old one as it was, scroll included |
| Change | Labels are not cut. Too many: they scroll with a faded edge, or become a select |

### Row, card that opens something

| Stage | |
| --- | --- |
| Rest | One target opens it. Buttons inside own their area, gaps between them included |
| Notice | A light fill over the full row. Its actions may appear, in room that was kept for them |
| Work | This row says "Opening…"; the others stay usable, and choosing another replaces it |
| Stay | Current, selected, and visited are three states. In multi-select a press on the row selects |
| Change | Decide which part gives way: the name is cut, the number never. The full name is readable on hover and focus |
| Leave | Fold and fade; neighbors close up; the toast offers undo; focus goes to the next row |

### Menu, select, popover

| Stage | |
| --- | --- |
| Appear | From its trigger, on the side that has room; `enter`, from `enterScale`. Opened by the keyboard: the first item is focused |
| Notice | One highlight, shared by the pointer and the arrows. Submenus open after a short rest and tolerate a diagonal path |
| Press | An item answers, then the menu closes. The select shows the new value at once |
| Stay | A check marks the chosen one, in room that every item keeps |
| Change | Taller than the window: it scrolls, with a faded edge. Longer than about ten: type to find |
| Leave | `exit`. Escape, a press outside, and a scroll of the page close it. That outside press does nothing else |

### Tooltip, hover card

| Stage | |
| --- | --- |
| Appear | After `tooltipDelay`; the next one within a moment at once. On keyboard focus at once |
| Rest | Names or explains; holds nothing to press. Anything to press makes it a popover |
| Leave | On leaving, on Escape, on press. A card that can be entered waits while the pointer crosses the gap |

### Dialog, drawer

| Stage | |
| --- | --- |
| Appear | `enterLarge`; the page behind dims and does not move. Focus goes to the first field, or to the safe button |
| Rest | The title asks or names; the buttons are verbs. Title and buttons stay while the middle scrolls |
| Work | The dialog stays open until the work has succeeded; its button shows it |
| Fail | Inside the dialog, above the buttons. Never close first and report later |
| Leave | `exitLarge`. Escape and Cancel mean the same. Unsaved text asks first. Focus returns to what opened it |

### Toast, banner, notice

| Stage | |
| --- | --- |
| Appear | At one edge, above anything fixed there; the second one stacks |
| Rest | One line and at most one action. Announced without taking the focus |
| Stay | Leaves after `toastStay`, longer with an action, and waits while hovered or focused. A failure that needs an answer is not a toast: it stays where it happened |
| Change | Progress turns into its result in the same toast |

### List, grid, page of data

| Stage | |
| --- | --- |
| Appear | Nothing before `loaderDelay`, then the shape of the content at its real size. One loader for the region, not one per item |
| Work | Refresh keeps the old content and marks it. More items load before the end is reached |
| Fail | In the region, with Retry; what did load stays |
| Change | Empty has three reasons, and three texts: nothing yet (what goes here, and the action that fills it), nothing found (what was searched, and how to widen it), all done |
| Leave | Coming back finds the place, the selection, and the filter |

### Picture

| Stage | |
| --- | --- |
| Appear | Its room is kept by ratio. A short fade once decoded; from the cache, none |
| Fail | A quiet fill of the same size, with a mark or the initials |

### Something that can be dragged

| Stage | |
| --- | --- |
| Notice | The grab cursor or a handle |
| Press | Past a few pixels it lifts: raised, following the pointer, with its old place marked |
| Work | A line or a gap shows where it will land; near an edge the list scrolls |
| Leave | It settles into its place. Escape or a drop outside puts it back. There is a way without dragging: arrows, or a menu |
