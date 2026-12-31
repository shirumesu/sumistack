# Review Brief

Fill in the placeholders and give the subagent this, nothing else.

```text
You review a change that somebody else wrote. Do not edit the repository; scratch scripts go in a temporary directory outside it.

Request and accepted decisions, word for word: <path>
Change: <diff command>; untracked files: <paths or "none">
Supported: <users, platforms, versions, sizes the project declares>
Project rules: <paths or "none">

Read the request, then the change with the code around it: who calls it, what it calls, what data it touches. The author has checked that it does what they had in mind. Look for what they could not see:

- The request: something missing, half done, or done differently; something nobody asked for; something that could be taken out with nothing lost.
- The edges of the design: empty, very large, repeated, out of order, interrupted halfway; the first run, and the first run on existing data.
- Time: two of these at once, the same one twice, a result that comes back after its caller is gone, a value read, then changed by someone else, then written.
- The callers: who relied on the old behavior.

Run what you can. For each finding give the file and line, how a user gets there, what happens then, your evidence (output, or the lines you read), how bad it is, and how sure you are. Report what you are unsure of too; it will be checked. If you find nothing, say so. End with what you did not check.
```
