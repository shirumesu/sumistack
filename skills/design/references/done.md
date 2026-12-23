# Definition of Done

A component or screen is done when every item below is **decided and built**, or marked not applicable with a reason. "Decided" covers choosing nothing on purpose ("no hover state: touch only"); it does not cover what happened by default. Items you cannot meet now go into the component's `Gaps`.

Work through it per component you created or changed. A section that plainly does not apply is dismissed in one line with its reason ("Motion: no transition added"); the sections that do apply get every item. Thresholds are defaults; the project's tokens and docs win.

## 1. Interaction States

For each interactive element:

- **Rest.**
- **Hover**, pointer devices only. Visible within 100 ms. Nothing essential is revealed by hover alone.
- **Pressed**, shown on pointer-down, not on release. The action commits on release and cancels when the pointer leaves before releasing.
- **Focus**, a visible ring for keyboard focus only (focus-visible), at 3:1 against what is behind it, never clipped by the container.
- **Selected, checked, or current**, distinct from hover and from focus.
- **Disabled**: looks unavailable, takes no hover, press, or focus, and says why where it would otherwise puzzle.
- **Busy**: an action in flight keeps the control's size, shows progress in place, does not start twice, and offers a way to stop. It disables nothing but itself.
- **Invalid, warning, read-only**, where the element holds a value.
- **Dragged and drop target**, where it can be moved.

One state shows at a time, in a written order of precedence (for example disabled > pressed > focus > hover > rest). Every change between states uses a motion token or is instant by decision.

## 2. Data States

For each view or data-bound component:

- **Loading the first time**: a placeholder shaped like the content, with the timing rules in [feel.md](feel.md#loading).
- **Refreshing**: the old content stays, marked as stale, until the new arrives. The layout does not empty and refill.
- **Empty**, three different cases: first use (say what goes here and offer the action that fills it), no results (say what was searched and how to widen it), and cleared by the user.
- **One, some, many, too many**: a single item, the typical count, and the count that needs paging, virtualization, or "show more".
- **Partial**: some fields missing, some items failed.
- **Error**: says what happened in the user's terms, offers retry, and keeps what the user typed.
- **Offline or stale**, when the product works without a connection.
- **Success**: acknowledged where the user is looking.

## 3. Content

- The longest realistic string, and that string 30% longer. Translated text runs 1.3 to 3 times the length of English, and short labels grow the most.
- The shortest and the empty value.
- One long unbroken token (a URL, a file name).
- Wrap or truncate is decided per text ([layout.md](layout.md#fit)). Truncated text has a way to be read in full.
- Numbers that change use tabular figures and do not shift their neighbors.
- A missing image or avatar has a fallback with the same size.
- Mixed scripts (CJK beside Latin) sit on one baseline at one optical size.
- Right-to-left, when the product ships it.

## 4. Input

- **Mouse**: hover, cursor shape, context menu where the platform expects one.
- **Keyboard**: every action reachable; Tab order follows visual order; Enter, Space, arrows, and Escape do what the pattern specifies; a composite widget is one tab stop with arrows inside. Focus moves into an opened surface and returns to its trigger on close. No trap: nothing focusable may exist only while another element has focus.
- **Touch**: targets of at least 44 pt (iOS) or 48 dp (Android); 24 CSS px is the floor on the web. No hover-only affordance.
- **Trackpad and wheel**: scrolling, and the swipe or pinch the platform's users expect.

## 5. Accessibility

- Name, role, and state reach assistive technology, and state changes are announced.
- Text contrast 4.5:1 (3:1 for large text); non-text marks and control boundaries 3:1.
- Color is never the only signal.
- The focus order matches the reading order.

## 6. Environments

- Every theme: light, dark, each accent, high contrast or forced colors.
- Reduced motion: movement and scale become opacity changes; feedback stays.
- Text scaled to 200%, or the platform's largest setting the product supports.
- The narrowest and the widest supported window (320 CSS px is the web reflow floor).
- Each platform the product ships on, where chrome or conventions differ.

## 7. Contexts

- On every surface it is placed on: page, panel, floating surface, over media, and under a scrim.
- Beside its usual neighbors: row siblings share height, radius, fill, and border treatment, and content lines up with the container's other content on both sides ([layout.md](layout.md#one-line)).
- Inside a scroll container: clipping, edge fades, sticky parts.
- Nested inside itself or a sibling, when that can happen.

## 8. Motion

- Appear, disappear, move or reorder, resize, and change state: each has a transition from a token, or is instant by decision (used a hundred times a day, triggered from the keyboard).
- The exit mirrors the entrance and is no longer.
- Interruptible: reversing mid-flight continues from the current value, with no jump and no restart.
- A reduced-motion form exists.
- Nothing loops unless it shows live activity.

## 9. Flow and Feedback

- Every action has its row in the action table ([flow.md](flow.md#action-table)) with no empty cell.
- Each one passes the six probes: slow, fails, again, another, leaves, returns.
- A wait shows progress according to its length ([feel.md](feel.md#loading)) and can be stopped.
- Results and errors appear where the user is looking; a toast is for results that happen elsewhere.
- A confirmation is only for actions that are destructive, irreversible, and uncommon; it names the object and labels its buttons with verbs. Everything else offers undo.

## 10. System

- No literal of a tokenized category at a use site: `census --compare` does not rise.
- No raw API from the component table outside its allowed file.
- The spec block matches what was built; level and gaps are current.
- Siblings were swept, and each is migrated or recorded.
