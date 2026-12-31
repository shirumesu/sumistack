---
name: write
description: "Write or revise text that people other than the user will read: email and letters, READMEs, documentation, release notes, pull requests, issue replies, and interface copy (labels, errors, empty states). Use to draft, rewrite, shorten, or translate it ('写封邮件', '润色', '改文案'). Not for your replies to the user or text for agents."
---

# Write

By the end of a task you know a great deal: what was tried, what changed, what the user told you. The reader knows none of it and did not ask. Text written by an agent is seldom badly worded; it tells people things they have no use for. So most of the work here is deciding what not to say.

## Steps

1. **Who reads this, where, and what do they do next?** Settle it in one line for yourself. Ask the user only when you cannot infer it and the text depends on it.
2. **Keep the form apart from the content.** The shape of a README, a changelog, or an email comes from its kind and from the project's existing ones. Filling in the shape is not yet saying something: a section with nothing to say is left out.
3. **List the points, and question each one.** Does this reader need it for what they do next? Should they know it at all? Do they know it already, or is it written somewhere you can link to? What survives is the text. A fact only the user has, you ask for; you do not invent it. A risk, a limit, a cost, or something that cannot be undone stays, even when it is unwelcome.
4. **Write it.** The point or the request comes first, then what the reader needs in order to act on it. Paragraphs are the default; a list is for parallel things, numbers for steps in order. Use the words this reader uses, and one word for one thing.
5. **Shorten by taking out points, not words.** A text made short by dropping its subjects, articles, and "because" is shorter and harder to read.
6. **Compare it with the source.** Numbers, names, conditions, negations, who does what, and how certain it is: "may" does not become "will", and a plan does not become a fact.
7. **Read it as the reader**, who has not seen this conversation, the diff, or the old version. Would they ever ask the question this sentence answers? If not, take it out.

Before step 3, read the row for your kind of text in [genres.md](references/genres.md): who reads it, what they must get, what is usually too much. For the last pass, [zh.md](references/zh.md) covers Chinese and [en.md](references/en.md) English.

## What Leaks

| It slips in | Because | Instead |
| --- | --- | --- |
| "Now supports", "no longer", "after the refactor" | You saw the old version | What is true today. A changelog, a migration guide, or a deprecation notice is the place for change |
| The option not taken, how it was found, "as requested" | You were in the discussion | Nothing. The reason for a change goes in its commit |
| Class names, modules, code names | You read the source | What the reader sees on the screen. Keep a name they have to type or look up |
| Paths on this machine, a customer, an internal link | It was in your context | Leave it out, or a placeholder |
| "May", "in some cases", in every other sentence | You are being careful | The one real condition, said once |
| Powerful, seamless, comprehensive | It sounds like the genre | What it does, or the number |

## Revising Someone's Text

Change the least that does what was asked. The author's opinions, feeling, doubts, and way of speaking stay, and so does every sentence that is already clear. Add no claim, no example, and no experience of theirs that they did not give you.

Hand over the text itself, ready to paste, in a form its destination accepts: plain text for a mail program, no Markdown where Markdown will not render. If you took out something the user may miss, say so in one sentence beside it.
