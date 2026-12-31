# A Page to Watch and Try

Words describe a mechanism; a page lets the user watch it and try it. Make one when there is something to operate, something that moves, many things happening at once, or more numbers than a reply can hold, and then do it early, not as a last resort. What a table, a tree, or numbered steps in the reply can show needs no page. The reply still carries the conclusion and the main steps, so that whoever does not open the page has understood it too.

**Design every page from its subject.** The kit below supplies parts, never a layout. Before writing it, settle three things:

1. **What can the user not picture?** One sentence. That is what the page shows.
2. **What would you draw on a whiteboard?** Draw the thing itself: the ring of a hash ring, a lane for each thread, the tree while it rebalances, the wave that is being added. Boxes of text about the thing are still text.
3. **What should they do to it** to see the idea happen? Change the input, step, drag, compare, break it. Usually one action carries the page.

| What is unclear | Ways to make it visible | In the kit |
| --- | --- | --- |
| What happens next | Steps, forward and back, with what changed marked | `player` |
| Which code runs | The source, with the present lines marked | `code` |
| Who does what when | Lanes along a time line, a message moving between them | `lanes` |
| How the parts are arranged | The structure drawn, with one real request lighting its path | `graph` |
| Shapes, counts, arithmetic | The numbers themselves, each opening the working behind it | `grid`, `working` |
| What a setting does | A handle to drag, with the result following live | `data-set`, `plot` |
| Something continuous: a curve, a motion, a rotation | The picture itself moving, with play, pause, and scrub | `player` with `seconds`, `plot`, your own SVG |
| How two things differ | Side by side on the same input | `pair` |
| How it was learned or found | A recorded run replayed, from knowing nothing | `player`, `grid` |

These are places to start; mix them, or draw the one the subject needs. A subject with a shape of its own, such as a ring or a wave, deserves its own drawing between the parts.

What makes a page clear, whatever it looks like:

- **The point is visible before any click**, and nothing moves until the user starts it.
- **Everything can be traced.** Real values are on screen, and a result shows where it came from.
- **All of it is there.** If the real process ends in 54 numbers, show 54, not a sample and "and so on".
- **The user can change something**, and everything follows. Where a result can be guessed, invite the guess before the click.
- **Words sit beside what they describe**, a line or two each, with the names, numbers, and order used in the chat.
- **The code computes what is shown**, with the real procedure. No result is typed into the text.
- **Nothing decorative**: no gradients, icons, or controls that do not change the idea.

## Write It

[lesson.html](../assets/lesson.html) is a page in two halves: the kit (style for light, dark, and phone, the controls, and the parts named above), and a short lesson filled in with them. Leave the kit unread; it is long, and its use is described where the lesson starts:

```shell
sed -n '/^LESSON/,$p' "<this skill's directory>/assets/lesson.html"
```

Start `preview.html` from the kit alone, then append your own lesson, from `<title>` to `</html>`. When the lesson is not in Chinese, change `lang` in the second line.

```shell
sed '/END OF KIT/q' "<this skill's directory>/assets/lesson.html" > "<scratch folder>/preview.html"
```

Keep the page in one file with nothing loaded from the network, in the session's scratch folder, outside the user's repository. Grow that file as the lesson goes on, and leave it there: they come back to it.

**Check before showing:** a mistake in the script shows as an orange box at the top of the page; compare the numbers with a separate calculation; work every control through its first and last state; look at it 400 and 700 wide, light and dark. When the browser tools refuse a local file, serve its folder on 127.0.0.1. Then open it for the user, and give two to four things to click in the chat, each with what they will see.
