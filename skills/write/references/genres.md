# Kinds of Text

The project's own habits come before this table. Lengths are starting points.

| Text | Who reads it | What they must get | Usually too much | Length |
| --- | --- | --- | --- | --- |
| Email, letter | Someone busy, often on a phone | What you want from them, by when, and the background that takes | Several greetings, a long history, their own mail repeated, a courtesy ending | The request in the first two sentences; 50 to 150 words, 100 to 200 Chinese characters |
| README | Someone who has just arrived | What it is, for whom, how to install it, the smallest use, its state and limits | Praise, architecture, development history, a directory tree that explains itself | The first screen answers "do I want this?" |
| Documentation page | Someone with a task, coming from a search | What is needed first, the steps, what they should see, what to do when it fails | An announcement of what follows, a summary of what was said, theory in the middle of steps | One page helps to do one thing or explains one thing, not both |
| Release notes, changelog | People who already use it | What is different for them, what they have to do, what breaks | Refactoring, CI, commit messages pasted in, internal names | One sentence per result a user can notice |
| Commit, pull request | The reviewer, and whoever asks why in three years | What changed and why, the risk, how it was checked | The diff retold file by file, a log of the work, anything not actually done | A first line that stands alone; read in a minute |
| Issue reply | The reporter, and onlookers | Where it stands, and their next step | How you found it, stacked thanks and apologies, internals | One or two sentences |
| Button | Someone in the middle of something | What will happen | A sentence, an exclamation, "OK" | A verb and its object: "Delete 3 reports", "删除报告" |
| Empty state | A newcomer, or someone who has just cleared it | Why it is empty and what to do | A joke, a tour of the feature | One or two sentences and one action |
| Error | Someone who was interrupted | What happened, what to do, what is safe | An apology, a code, the mechanism | One or two sentences, beside what failed |
| Confirmation | Someone about to do what cannot be undone | The thing, the consequence, whether it can come back | "Are you sure?", an explanation of the buttons | A title, one sentence, buttons that are verbs |

## Two That Go Wrong Most

**README.** Agents write down everything they know about the project. Write for the reader who will give it thirty seconds, and link the rest.

**Release notes.** The commit list is the author's view. Go through it asking what somebody who uses this will notice; several commits are often one line, and many are none.

When documentation is updated after a change, correct what the change made untrue, wherever it is written. Search for it. Add nothing on the way.
