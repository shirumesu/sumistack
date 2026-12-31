# A Page to Watch and Try

Words describe a mechanism; a page lets the user watch it and try it. Make one when there is something to operate, something that moves, many things happening at once, or more numbers than a reply can hold, and then do it early, not as a last resort. What a table, a tree, or numbered steps in the reply can show needs no page. The reply still carries the conclusion and the main steps, so that whoever does not open the page has understood it too.

**Design every page from its subject.** There is no house layout. Before writing it, settle three things:

1. **What can the user not picture?** One sentence. That is what the page shows.
2. **What would you draw on a whiteboard?** Draw the thing itself: the ring of a hash ring, a lane for each thread, the tree while it rebalances, the wave that is being added. Boxes of text about the thing are still text.
3. **What should they do to it** to see the idea happen? Change the input, step, drag, compare, break it. Usually one action carries the page.

| What is unclear | Ways to make it visible |
| --- | --- |
| What happens next | Steps, forward and back, with what changed marked |
| Who does what when | Lanes along a time line, a message moving between them |
| How the parts are arranged | The structure drawn, with one real request lighting its path |
| Shapes, counts, arithmetic | The numbers themselves, each opening the working behind it |
| What a setting does | A handle to drag, with the result following live |
| Something continuous: a curve, a motion, a rotation | The picture itself moving, with play, pause, and scrub |
| How two things differ | Side by side on the same input |
| How it was learned or found | A recorded run replayed, from knowing nothing |

These are places to start; mix them, or invent the one the subject needs. SVG, canvas, and plain elements are all fine.

What makes a page clear, whatever it looks like:

- **The point is visible before any click**, and nothing moves until the user starts it.
- **Everything can be traced.** Real values are on screen, and a result shows where it came from.
- **All of it is there.** If the real process ends in 54 numbers, show 54, not a sample and "and so on".
- **The user can change something**, and everything follows. Where a result can be guessed, invite the guess before the click.
- **Words sit beside what they describe**, a line or two each, with the names, numbers, and order used in the chat.
- **The code computes what is shown**, with the real procedure. No result is typed into the text.
- **Nothing decorative**: no gradients, icons, or controls that do not change the idea.

[example.html](../assets/example.html) shows the effect to aim for: a lesson on how a 154-byte program reads handwritten digits, where two answers in a row had failed, one of them with a still picture, and seeing all 54 numbers computed settled it. It is made of number grids because its subject is one. Learn from why it works; do not copy its layout.

Write one self-contained `preview.html`, with nothing loaded from the network, in the session's scratch folder, outside the user's repository. Grow that file as the lesson goes on, and leave it there: they come back to it.

**Check before showing:** compare the numbers with a separate calculation; work every control through its first and last state; look at it 400 and 700 wide, light and dark. When the browser tools refuse a local file, serve its folder on 127.0.0.1. Then open it for the user, and give two to four things to click in the chat, each with what they will see.
