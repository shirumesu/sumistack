# Flow

What happens when someone acts, waits, fails, changes their mind, or comes back. A screen can match its spec to the pixel and still be wrong here: one slow request greys out a whole panel, a menu item does nothing for four seconds and then throws the user onto another page, a rating clicked during a save is dropped without a word. None of this shows in a picture, so it is decided before the look and checked on its own.

## Action Table

For every action the change adds or touches, write one row before building. It goes into the component's or screen's spec. An empty cell is a behavior nobody decided.

| Action | At once | While it runs | Replaced or stopped by | Success | Failure | Undo |
| --- | --- | --- | --- | --- | --- | --- |
| Mark as watched | The cell changes | Nothing is locked | The next mark; saves queue | – | The cell returns; reason under the grid | 8 s |
| Open a result | The row says "Opening…" | Other rows stay usable | Opening another row; Cancel | The player opens | Reason in this row, with Retry | – |
| Delete files | Confirmation names them | The row shows progress | – | The row folds away | Reason in this row | None, hence the confirmation |

## Rules

Defaults for a product that has none. The ones a product adopts go into its `patterns.md`.

**Starting**

1. **Answer where the user acted**, within 100 ms.
2. **Take effect first** when success is likely and the action is reversible: show the new state, save behind it, and on failure go back and say why.
3. **Open first, load inside.** A screen or dialog that needs data opens at once and shows its own loading, error, and retry. Waiting on the old screen and then jumping moves a user who may have gone elsewhere. A result never navigates someone who has left.

**While it runs**

4. **Busy locks only itself.** Track it per item, not per panel. A shared `busy` flag that disables neighbors is the most common fault in this file.
5. **A new action replaces the one under way** when only the latest matters (search, open, connect, sync): cancel the old request and drop its late answer. Edits that each matter (a rating, a tag, a note) queue instead; none is dropped. The same action twice is one action.
6. **Every wait can be stopped** from every place that shows it. Stopping is not an error and shows no red text. A step that finishes outside the app (browser sign-in, a scanned code, a system prompt) may never finish, so its button turns into Cancel.
7. **Never refuse in silence.** `if (busy) return` behind an enabled control is a bug: the click was accepted and thrown away.

**Ending**

8. **Report where the user is looking.** If they have left, use a notice that offers the way back, never a jump and never a dialog.
9. **An error sits beside what failed**, names it (which item, which host, which field) with the reason in the user's terms, and retries that step only. Earlier results and typed text stay. It goes away when its cause does: on the next success, a changed input, or a cancel.
10. **A batch reports both numbers** ("9 added, 3 failed"), marks the failed items, and can retry just those.
11. **Reversible: undo. Irreversible: confirm**, naming the object, with a verb on the button. If the last step is one the program can do (restart, reopen), it does it.
12. **No dialog the user did not cause.** A conflict or a background result waits as a marker or notice until they come to it.

**State**

13. **Status has one source.** Read it from the store that holds the truth, by a stable identity (id, hash), not from what this page remembers starting. Leaving and returning, or meeting the same thing on another screen, shows the same status.
14. **What sets a status can clear it.** A "failed" badge needs an action that repeats the real operation. A connection test that passes while the badge stays is testing something else.
15. **A background failure is said once** until it recovers, in its own row. Repeated toasts about something the user did not start are noise.
16. **Input survives.** Text typed but not committed counts as a change (a tag without Enter); one invalid field does not discard its valid neighbors; closing with changes keeps a draft or asks.

**Reaching it**

17. **Controls inside a clickable row own their area.** A click on a disabled button, or on the gap beside it, falls through to the row and triggers something else unless the area absorbs it.
18. **What the mouse reaches, the keyboard reaches**: context menus (Menu key, Shift+F10), multi-select (Escape leaves, Delete deletes), reordering.
19. **Text fields keep the system's editing keys.** App shortcuts do not fire while someone types; check the shortcut list per platform, and show each platform its own keys.
20. **One action, one name, one result.** Find every other place that performs it (list and detail, menu and button, second window) and make them agree.

## Six Probes

Run each action through these, on paper before building and against a fake backend after ([verify.md](verify.md#3-interact)):

1. **Slow.** The answer takes ten seconds. What does the user see, and what can they still do?
2. **Fails.** At each step, not only the first. What is kept, and what does Retry repeat?
3. **Again.** The same control twice, quickly.
4. **Another.** A different item of the same kind while the first is running.
5. **Leaves.** They navigate away, close the surface, or switch accounts before it ends.
6. **Returns.** They come back, or open the same thing from somewhere else.

## Where Faults Hide in Code

Search for these when reviewing flows, then trace each hit through the probes:

- an early return on a busy flag, and controls disabled by a flag they do not own;
- an `await` before a navigation or a dialog;
- a status map or set held in a page's own state;
- a request with no cancellation, or whose answer is applied without checking that it is still wanted;
- an error field that is set in one place and cleared in none;
- a callback parameter that only some callers pass, with nothing said to the user when it is missing;
- a catch that logs and continues;
- a click handler on a row that contains its own controls.
