# What Makes It Look Generated

Read this when you build a new screen, and again before you call one finished. One sign alone proves nothing, and a sign the owner chose is not a sign. Several together say that nobody decided.

The cause is always the same: without a decision, a model takes the most common one. So a list of forbidden looks does not help for long; ban the purple gradient and the next default is cream paper with a serif. What helps is to give each part a reason. For each of the following, ask what it tells the user, and take it away if the answer is nothing.

## Looks

| Sign | Find it | Instead |
| --- | --- | --- |
| **Everything in a box.** Cards in cards, a frame around a table | A border or shadow inside a border or shadow | The weakest separation that works: more space between groups than inside them, then a line, then a fill. A box is for something one can act on |
| **Equal weight everywhere.** Three or four identical cards with an icon, a title, two lines; a row of number tiles | Three siblings with one size and one structure | Rank by what the user came for. One thing is large; lists are rows |
| **Icon in a tinted square**, emoji or sparkles as icons | `gaps.mjs`: emoji, sparkle | One icon set at text size, or no icon. An icon that repeats its label goes |
| **Gradients, glow, glass, gradient text** | `gaps.mjs`: gradient-text, purple-gradient, glass | A flat surface, one accent with one meaning. Blur only where something real shows through |
| **A colored stripe** down one side of a card or note | `gaps.mjs`: side-stripe | A fill for selection, a word for status |
| **Pills and dots on everything**, a pulsing dot beside "Live" | A rounded label that never changes | Plain text. Color and badge for the exception only |
| **A small spaced all-caps line above each heading** | `gaps.mjs`: eyebrow | The heading alone |
| **Everything centered**, or large round corners on all of it | Centered text of more than one line; one radius on every class | Text starts at one line. The radius follows the class |
| **Bold, color, and size at once** | Three ways of emphasis on one line | Two at most ([layout.md](layout.md#rank)) |
| **Everything fades up on load**, every card lifts on hover | An entrance on what was already there | Motion answers an action or shows a change ([feel.md](feel.md#motion)) |
| **The kit untouched** | The theme equals the library's own default | The seven identity choices ([parameters.md](parameters.md#first-identity)) |

## Type and Color

- **Bold small text**, above all Chinese, Japanese, or Korean at 12 px or less: the strokes clot. Regular weight; size and color do the ranking.
- **A weight the bundled font lacks.** Something else renders. Write the weight that does.
- **The chosen item turns bold**, and its width jumps. Keep the weight; the fill marks the choice.
- **Numbers in a column without tabular figures**; capital English labels in an interface of another language.
- **A color per section icon, or a source label in the hue of a status.** Neutral ink, so that color keeps its meaning.
- **An accent as small text on a light surface**, below 4.5:1, or a color tuned for one theme only. A deeper ink of the same hue, as a theme role.
- **One hard edge** where the other edges of a region fade, or an empty band under one column while its neighbor runs to the bottom. Treat the edges alike; let the content fill the height.

## Words

- **The same thing said twice**: a heading, a subtitle that repeats it, a helper line that explains it. Keep the first.
- **Details strung together with " · "**, a full stop after a one-line hint, an exclamation mark. Separate elements, and no mark at the end.
- **Advertising in a tool**: seamless, powerful, effortless. Name the thing or the number.
- **A default written out**: "Enabled" on every row, "Completed" on every finished item. Show the exception.
- **Vague buttons**: "Submit", "OK", "Learn more". The verb and the object: "Delete 3 reports".
- **Invented content**: people, numbers, quotes, a chart from random values. Use real data, a sample that says it is one, or an honest empty state.
- **Raw errors**: a code, or "Something went wrong". What failed, why, and what to do.

## Drift

The system falls apart in the same few ways. The first draft of one screen is usually even; it is the fifth request that breaks it.

| Sign | Find it | Instead |
| --- | --- | --- |
| A component built a second time | Search the shared folder by role before writing; search raw calls after | Use, extend, extract ([components.md](components.md#reuse-ladder)) |
| Almost the same value: 13 and 14, three grays, 180 and 200 ms | `census.mjs`: strays | The nearest token |
| A role the system lacks, filled in on the spot (success, warning) | A literal color beside a status | Add the role once |
| The same corner inside and outside | Compare parent and child | Inner = outer − gap |
| Two answers to one question: a toast here, a dialog there | List every overlay and what it is for | One rule in `patterns.md` |
| Half a migration | Search the old name: nothing may be left | Finish it, or do not start it |

## Three Quick Looks

1. **Blur it**, or shrink the render to a fifth. What stands out first should be what the user came for.
2. **Swap the name.** If the screen would fit any other product as it is, no identity choice has been made.
3. **Remove one thing.** Take away the element with the weakest reason. If nothing is lost, leave it out and look for the next.

To clear these signs out of finished screens, run a [system pass](../SKILL.md#system-pass). Leave a cue that people read at a glance (rating stars, a tag color the owner chose) even when a purer form exists.

The signs under Type and Color, and choosing fixes one by one with the owner, are adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Keep this credit in copies.
