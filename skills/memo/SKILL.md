---
name: memo
description: "Write, revise and remove the user's memory: plain Markdown files kept outside the repository (rules in MEMORY.md, short entries under notes/, long documents under docs/ and in folders that other skills own), shared across machines and agents through git. Load before writing memory - when the user asks to remember, correct, or forget something, corrects you, states a preference, or warns you, or the work reveals a pitfall that will recur - and land the write before the final reply. Also for /sumistack:memo tidy, a manual cleanup. Reading memory needs no skill: session start lists every file."
---

# Memo

Memory is plain Markdown in a git repository outside the product repositories, at `~/.agents/sumistack-memory`. Every session starts with the rules of two `MEMORY.md` files (every project, and this project) and a map of every other file with one line that says when to read it. You read and write the files with your own file tools. When the turn ends, a check runs on the files you changed and sends you back if one breaks the rules below. Most work earns no entry; no write is a normal outcome.

## Layout

```text
~/.agents/sumistack-memory/
  context/                 holds for every project
  projects/<project>/      one project; its name is in the session-start text
    MEMORY.md              rules that apply to most tasks here, handed over at every session start
    notes/<topic>.md       short entries about one topic: pitfalls, facts, pointers
    docs/<name>.md         anything longer than an entry: a procedure, a plan, a reference
    <area>/                files that one skill or subject owns, such as design/
    sessions/              archives of past sessions, written by the hooks; never edit them
```

- A new kind of memory is a new folder. Its index is the file named after it (`design/design.md`): it says what the folder holds and how its files relate.
- No folder holds more than 12 memory files. Past that, group related files into a subfolder with its own index.
- Every file except `MEMORY.md` opens with a frontmatter block:

  ```text
  ---
  description: Read before publishing a version: the steps and the checks.
  ---
  ```

  That one line, at most 160 characters, is all a later session sees of the file. Write the situation that should make an agent open it, not a title.

## What Earns an Entry

- The user corrects you, states a preference, or warns you about something.
- A pitfall that will recur: an error a tool gives on a known input, a step that must not be skipped.
- A decision and its reason that the code and its history do not show.

Not worth saving: progress, finished work, one-off problems, rejected proposals nobody will raise again, general knowledge, overviews of the code, anything the code, git history or repository docs already answer, and secrets.

## Where It Goes

| What | Where |
| --- | --- |
| A rule that applies to most tasks in this project | The project's `MEMORY.md` |
| The same, for every project | `context/MEMORY.md`, only when the user says it holds everywhere or the same preference shows up in a second, unrelated project |
| A pitfall, fact or pointer tied to one topic | `notes/<topic>.md`; start a new file when no topic fits |
| More than an entry can hold | `docs/<name>.md`, or the folder of the skill that owns the subject (design docs go to `design/`) |

`MEMORY.md` costs context in every session and holds at most 3,000 characters. When it is full, move the rule that applies least often to a notes file. Do not compress rules into riddles to make room.

Never write memory into the source repository.

## Writing an Entry

`MEMORY.md` and the files under `notes/` hold only headings and entries. An entry is one line:

```text
- When you publish a version, run `scripts/release.sh --check` first. Why: 0.3.1 shipped without the Windows build. [agent 2026-03-02]
```

- It ends with `[user <date>]` when the user said it and `[agent <date>]` when you concluded it. The date is the day it was written or last revised.
- An `[agent]` entry carries `Why:` with what you saw: the error text, the failed command, the wrong result. A rule with no source is a guess; do not save it. For a `[user]` entry, add `Why:` when the user gave a reason.
- At most 300 characters.

Wording follows Simplified Technical English (ASD-STE100), which exists so that instructions are read one way only:

- One instruction per sentence, in the imperative: "Run X", not "X should be run".
- At most 25 words per sentence. A CJK character counts as half a word.
- Condition first: "When Y, do X." A prohibition states its condition: "Do not X when Y."
- One word for one thing. Use the name the code or the user uses, and the same name every time.
- Name the literal thing a later session will meet: the command, the file, the error text, the host. Those are the words a search will use.
- No vague qualifiers: "properly", "as needed", "if necessary", "etc.".
- Write in the language the file already uses.

Long documents under `docs/` and in skill folders are ordinary Markdown: state rules, exceptions and reasons, and leave out what the code shows. A file holds at most 16,000 characters (a notes file 8,000); past that, split it by topic into files in one folder.

## Before You Write

1. Read the file you are about to change. It is small. When an entry already covers the point, revise that line and its date; do not add a second one. The same thing said twice in different words is how memory rots.
2. When you do not know which file holds it, run `memo search <words>`.
3. When an entry is wrong, follow the code and the user, then correct the line or delete it. Git keeps the old text; leave no struck-through copy.
4. When you move or rename a file, search for its path in the other files of the scope and fix them.

## Past Sessions

Projects that the store's `sessions.json` lists keep their conversations. `memo search <words> --sessions` adds the turns of past sessions that hold every word, newest first; `memo session <id> --turn <n>` prints the turns around a hit; `memo sessions` lists recent sessions. A past session shows what was true on its date. Check the code before you rely on it, and do not copy its conclusions into memory without that check.

## The Check

`memo check` runs the same check as the end of a turn: the limits above, the entry format, a description on every file, folder width, and key-shaped secrets. Fix what it names; do not work around it by moving text to a place it does not look.

## Tidy

Run only when the user asks (`/sumistack:memo tidy`).

1. Run `memo check --all` and `memo map`, then read both `MEMORY.md` files and the notes of the project.
2. Propose changes one line each: delete an entry that the code now contradicts or that no longer applies, merge two that say the same thing, move a rule that rarely applies out of `MEMORY.md`, fix a description that would not lead an agent to its file, split or regroup files.
3. For each rule whose mistake a machine could catch, propose the check that makes it impossible instead: a type, a lint rule whose message names the fix, a hook, or a script, in the project the rule belongs to. A rule that needs judgment stays a rule.
4. Apply only what the user accepts. For a check, show it failing on the old mistake, then delete the entry. Run `memo sync`.

## Finish

Land qualifying memory before the final reply and mention the write in one line. Keep a no-write decision silent. The hooks sync the store; when a sync failure is reported, tell the user, and do not resolve a git conflict in the store unless asked. Storage, sync and commands: [storage](references/storage.md).
