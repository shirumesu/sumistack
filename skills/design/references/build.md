# Build a Design System

From nothing, or from screens that never had one, to a system that is finished and stays so. Each phase leaves a result and ends at a gate; do not start the next before the gate holds.

Two rules carry the whole thing:

- **Depth before breadth.** Finish one component through its whole life before you start the next. Twelve components that only have a look are the usual end of a design system; three finished ones are the start of a product.
- **Write down where you stand.** The coverage table (below) is part of the design docs and is updated at every gate, so a later session continues instead of starting over.

Match the depth to the request. For a small change in a project without a system, do phases 1 to 3 for the area you touch, finish that component, write down what remains, and stop.

## 1. Survey

Skip what does not exist yet in a new product; do not skip the list of roles.

- Run `census.mjs` for the values in use and `gaps.mjs` for unfinished places ([verify.md](verify.md#1-static)).
- List every element by its role ("pick one of a few", "confirm something destructive"), and every place that builds it. Note the raw platform calls.
- Look at each screen, or at renders of it.
- Collect what the owner has already accepted and rejected.

**Gate:** every element on every screen has a role, and every role has a list of the places that build it.

## 2. Direction

- State who uses the product, for what, on what device, how often, and how densely. A tool used all day and a page seen once need different systems.
- Settle the seven identity choices in [parameters.md](parameters.md#first-identity). In an existing product, read them off its best screens. In a new one, propose them with reasons; when nobody can say what it should look like, prototype first ([explore.md](explore.md)).
- Two to four words for the feel, each tied to parameters ([feel.md](feel.md#adjectives)).

**Gate:** the owner has agreed, or the choices are recorded as assumptions and named in the report.

## 3. Foundations

- Write the token layer: values from the product where they form a scale, from [parameters.md](parameters.md) where there is a hole. Existing code: the dominant value of each cluster becomes the token, so nothing changes on screen yet.
- Name by purpose, every theme from the start ([tokens.md](tokens.md)).
- Compute the contrast of every ink on every surface, in every theme.

**Gate:** the token sheet is rendered and looked at in every theme, and the arithmetic passes.

## 4. First Component: the Button

Build it alone, through all ten stages. It decides how the whole product answers a hand: press, focus, busy, done, failed, unavailable. Put those answers where the next components can reach them (a shared press effect, focus ring, busy state), not inside the button.

**Gate:** its state sheet is rendered in every theme and on every surface; the real button has been pressed, pressed twice, made slow, made to fail, reached by keyboard.

## 5. The Other Controls

In this order, since each builds on the one before: icon button, text field, switch and checkbox, segmented control and tabs, row, menu and select. Lives: [lifecycle.md](lifecycle.md#lives-by-class).

**Gate:** no empty cell in the coverage table; side by side, controls of one row share height, corner, fill, and focus ring.

## 6. Surfaces and Feedback

Panel, popover, tooltip, dialog, drawer, toast, banner, loading shape, empty, error, progress. Settle which one answers which need ([lifecycle.md](lifecycle.md#which-surface)) and write it into `patterns.md`, so that nobody later chooses between a toast and a dialog by feeling.

**Gate:** as before, plus: each opens and closes from the keyboard, returns the focus, can be turned round midway, and stays inside the window at every edge.

## 7. Patterns

How the parts work together: a form from typing to saved; a list from loading through empty and error to its fortieth page; deleting and getting back; navigation and coming back; the page template with its insets ([layout.md](layout.md), [flow.md](flow.md)).

**Gate:** each pattern exists once, running against a backend that you can slow down and make fail.

## 8. Screens

Start with the hardest screen, not the prettiest: it shows what the system lacks. Go back to the layer that lacks it. Then migrate the rest, one kind of element at a time through all screens, and delete the old version in the same change.

**Gate:** a search for every old component, raw call, and old value finds nothing outside the shared folder; whole screens compared before and after.

## 9. Guard and Hand Over

- The check for raw calls and literals ([tokens.md](tokens.md#enforcement)): the census and the searches, and a lint rule where the owner agreed to one.
- The docs say what is true now ([system.md](system.md)): index, roles, specs, decisions, coverage.
- Tell the owner what is finished, what is open, and what they should try by hand.

**Gate:** a later session that opens only the index can add a screen without inventing anything.

## Coverage Table

One row per component, one column per stage; it is the index of `components.md`.

```text
| Component | Appear | Rest | Notice | Press | Work | Succeed | Fail | Stay | Change | Leave | Keys | Themes | Left |
| Button    | –      | ✓    | ✓      | ✓     | ✓    | ✓       | ✓    | ✓    | ✓      | –     | ✓    | ✓      |      |
| Row       | ✓      | ✓    | ✓      | ✓     |      | ✓       |      | ✓    | ✓      | ✓     | ✓    | ✓      | no way to stop "Opening…"; failure is only logged |
```

- `✓` rendered or tried, and seen to work. `–` does not apply, with the reason in the spec. Empty means missing, and `Left` says what.
- A tick is evidence, not intention: code that was written but never looked at is empty.
- The system is finished when no cell is empty, every screen uses it, and the guards fire. Until then the table says how far it is, and the report repeats it.
