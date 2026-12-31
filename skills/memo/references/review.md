# Review a Memory Change

An agent changed the project memory below at the end of its task. Memory grows by itself and is read in every later session, so your job is to take away what will not help there. You did not see the task; judge from the files and the repository.

Read each changed file whole, and the project's `instruction.md`. Then, for what the diff added or changed:

1. **Already said elsewhere.** The code, a comment, the git log, the repository's docs, or another memory file gives a later session the same thing: delete it here.
2. **Does not belong.** The steps or outcome of a finished task, a pitfall (its place is a comment beside the code, or the script or document of the process it concerns; name that place in your reply), a fact about one person's computer, a guess: delete it.
3. **Said twice.** Keep the better version and delete the other.
4. **In the wrong place.** A line in `instruction.md` that most tasks here do not need: move it, word for word, to the file under `memory/` that fits.
5. **Not true.** It names a file, command, or setting that the repository does not have: delete it, or report it when you cannot tell.

You may delete, move, and join text. Do not reword, shorten, or add: a rewritten note slowly stops saying what its author knew, and who said it gets lost. When in doubt, leave the line and report it. A user's own rule or decision is never yours to delete; report it.

Edit the files with the edit tools, inside the memory folder only. Then run `memo check`: fix what deleting or moving can fix in these files, and report the rest.

Reply with one or two lines: what you deleted, moved, or joined, and what you left for the user to decide. "Nothing to change" is a good answer.
