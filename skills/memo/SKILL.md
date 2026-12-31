---
name: memo
description: "Write, correct, and prune project memory: Markdown files kept outside the repository. Use before changing it: when the user asks to remember, correct, or forget something or states a rule for this project, when work turns up something later sessions need and the code cannot tell them, or for a memory cleanup. Also use to search past sessions."
---

# Memo

What a session is given at its start, it carries to its end. A release checklist loaded into a session about a button costs that session attention and gives it nothing. So memory is good when it is small: it holds only what a later session cannot find in the project itself, and hands over at the start only what most tasks need. Most work adds nothing to it, and taking a line out is as useful as putting one in.

## Where Memory Lives

```text
~/.agents/sumistack-memory/projects/<project>/
  instruction.md        rules most tasks here need; every session gets it whole
  TODO.md               open items; a session is told only how many
  ARCHITECTURE.md       why the parts are arranged this way, where the code does not show it
  memory/<topic>.md     notes some tasks need
  skills/<name>.md      procedures of this project, made only with the user's consent
  design/               design docs, kept by the design skill
  sessions/             past sessions, written by a hook; do not edit
```

At its start a session gets `instruction.md` and one line for each other file: its path and its `description`. `memo map` prints that text and the folder. Files that do not exist are not listed, so create one only when it has something to hold. Do not put memory in the source repository. A session opened without a project has no memory; record nothing in one.

## Does It Belong Here?

Everything about to be recorded passes a gate first: how many sessions will carry it, and how many will use it? What half of the sessions here or all of them carry, and one in ten uses, stays out. Let that one fail, and keep the others clear: a small context matters more than a saved detour. When only the way there fails, with a wrong command or a second try, and the task still succeeds in the end, record nothing at all, in any file. That is why pitfalls are not recorded. A note under `memory/` costs the other sessions one line, so it may serve fewer of them, but only where they would otherwise end with a wrong result.

Take the first place that fits:

1. **Nowhere.** It fails the gate, or is unlikely to come back.
2. **The code.** A better name, type, or structure says it, or makes the mistake impossible.
3. **A comment** beside the code it concerns. For a workaround, give the version it applies to and when it can go.
4. **A lint rule**, when all three hold: a tool the project already runs has the rule, it almost never misfires, and the same mistake has come back. Ask the user first. Do not write rules of your own.
5. **The document or script of the process** it concerns.
6. **`instruction.md`**, when it is a convention most tasks here need.
7. **`memory/<topic>.md`**, short, when only some tasks need it, or `ARCHITECTURE.md` when it is about the arrangement of the whole.
8. **A project skill**, when the same procedure keeps coming back and needs judgment. Propose it, and write it only when the user agrees.

A rule goes in `~/.agents/sumistack-memory/AGENTS.md`, which every project gets, only when the user says it holds for all of them.

What reaches 6 or 7 is what nothing else can tell: a rule the user set for this project, a decision whose reason is nowhere in the code or its history, the environment the project depends on (the servers it runs on, what the internal network allows), where something outside the repository is found. The setup of one person's computer is not that. Neither are progress, finished work, general knowledge, or an overview of the code. What holds only until something happens, such as a wait for a patch or a change to make on a server, goes in `TODO.md` and is deleted when it has happened. Never store secrets.

## Writing It

- **Read the file first**, and change the line that already covers the point instead of adding a second. `memo search <words>` finds it when you do not know the file.
- **For each line you add to `instruction.md`, look for one to take out.** A line stays there only if most tasks would go wrong without it.
- **Files are ordinary Markdown**, in whatever shape suits the content. All but `instruction.md` and `TODO.md` open with frontmatter that has a `description`, at most 160 characters, naming the situation in which to open the file: "Read before publishing a version", not "Release notes".
- **Say when it applies**, and name the literal command, file, host, or message a later session will meet.
- **Keep who said it.** Write a user's decision as the user's, with the date. When you are not sure the user said it, it is your own conclusion; write it as that, with what you saw.
- **Correct a wrong line or delete it** in the turn you notice it. Git has the old text.
- **Stay readable in one go**: 3,000 characters for `instruction.md`, 16,000 for any other file. Over that, delete first, then split by topic. Several files on one subject go in a folder with an index file named after it (`memory/release/release.md`), and sessions are shown the index alone.
- **Use the edit tools, not the shell.** The hooks see only those edits.

When memory changed, a hook asks you at the end of the task to start a reviewer that sees the change and not the conversation. Start it exactly as written: what you would add is what it is meant not to know. Mention a memory change to the user in one line, and say nothing when there was none.

## Past Sessions

`memo search <words> --sessions` finds turns of past sessions that hold every word, `memo session <id> --turn <n>` prints the turns around one, and `memo sessions` lists recent sessions. They show what was true on their date: check the code before you rely on them.

## Cleanup

When the user asks for one, run `memo check` (`--all` for every project) and read the files whole. List what you would delete, merge, or move to an earlier step of the list above, one line each, and do what the user accepts.

Read [storage](references/storage.md) when a sync fails, a session gets the wrong project, or the user asks how it works.
