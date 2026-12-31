---
name: inspect
description: "Find a bug's root cause and fix it there, or have a fresh reviewer check a change. Use before the first edit when the user reports an error, crash, wrong output, regression, slowness, or a fix that did not work ('报错', '不对', '还是不行'), and when the user asks to review or check work ('审查', 'review'). Also once after a large, complex change of your own."
---

# Inspect

Finding a bug and reviewing a change need the same thing: evidence you ran or read, not code that looks suspicious.

## What Counts

**A bug** breaks something that was promised (the request, the code's own contract, the user's data), and a user the project supports can reach it in a way you can describe. One ordinary event that loses data, leaks it, or charges twice counts even when it is uncommon. A chain of unlikely ones (cancelled halfway, the power lost, then a conflict on recovery) counts only in infrastructure and in libraries others build on; in an application, code for it is only more to maintain. A case that no supported user meets is not a bug.

**The code or the environment?** Reproduce it in the setup the project declares.

- It fails there, or on something ordinary users differ in (time zone, language, a space in a path): fix the code.
- The project needs something it does not declare: fix the declaration.
- It fails only on this machine, because of a broken install, a proxy, an old global tool: tell the user what to repair. Do not teach the code to live with it.

**A fix** goes where the state first becomes wrong, so that every caller gets it, and is as small as that allows. Swallowing the error, a fallback, a retry, or a branch for the reported input only moves the bug.

## Finding a Bug

1. **Reproduce it.** Get one command that shows the user's exact symptom and compares against the right result, so that hiding the symptom does not pass. Keep it outside the project. If you cannot, say what you tried and ask for what is missing.
2. **Follow the call path back** from the symptom to the first place where a value or state is wrong. Look at real values at each step; compare with an input that works. For a regression, start from the diff since the last good version, or bisect in a temporary worktree.
3. **Say the cause in one sentence** before you edit product code: this trigger, at this file and line, leads to this symptom. It has to explain everything the user saw. A place is not yet a cause: say why the code goes wrong there.
4. **Fix it there.**
5. **Run the same command.** It failed before and passes now. If nothing changed, check first that the copy you edited is the one that runs.
6. **Look for the same mistake elsewhere.** Fix it within the scope of the request, and list the rest.

For slowness, measure before and after, and make sure both runs did the same work. When three explanations have been ruled out, stop: report what you know, how each was ruled out, and what you need. When the user only asked why, end at step 3. Remove your temporary logs and scripts.

## Reviewing a Change

The author reads a change through what they meant. A reviewer who has only the request and the change sees what is actually there: the requirement that was dropped, the edge nobody designed, two things happening at once.

Do this when the user asks. On your own, do it once, before you report, and only when the work is large enough to be worth a subagent: many parts that depend on each other, or a big change to data, concurrency, money, security, or an interface others use.

1. Put the user's messages that define the task into a temporary file, word for word, with the decisions they accepted. Leave out your reasoning; a reviewer who has it repeats it.
2. Start one read-only subagent with the [brief](references/brief.md). One round is enough.
3. Check each finding yourself: open the lines, reproduce the behavior, hold it against What Counts. Drop what does not stand.
4. Report the rest, worst first: where it is, how a user gets there, what happens. If the user asked for the review, change nothing until they say so. If you started it, fix what stands, and say what was found.

A clean review is a good result and not a guarantee: reviewers often miss races and boundary cases. Say what was not checked.
