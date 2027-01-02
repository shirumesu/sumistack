# Memory: Setup and Everyday Use

Memory is plain Markdown in a git clone of a private repository you own, at `~/.agents/sumistack-memory`. Agents read and edit the files with their own tools, so each change shows in the conversation, and you can open the same files on GitHub or in any editor. Nothing leaves your machine except through the git remote.

What is worth recording, and where, is in the [memo skill](../skills/memo/SKILL.md). Where files live, what each hook does, the limits, sync, and session archives are in [storage](../skills/memo/references/storage.md).

## Setup

Run once per machine, in a terminal. It needs Node.js 22.13 or newer.

```shell
node <sumistack>/bin/sumistack.mjs memo setup <private-repository-url>
```

It shows each change and asks before applying it (`--yes` applies all, and stops where step 2 or 3 needs a choice):

1. Clone the repository into `~/.agents/sumistack-memory`, or create a local repository when no URL is given. An existing folder without git is left alone and setup stops; move it aside first.
2. Replace `~/.claude/CLAUDE.md` with the single line `@~/.agents/sumistack-memory/AGENTS.md`. If the store has no `AGENTS.md` yet, the current content moves into it. If both have different content, setup shows the difference and asks which to keep: the store's, with the other saved beside it as `CLAUDE.md.<time>.bak`, or this computer's, which then replaces the store's.
3. Link `~/.codex/AGENTS.md` to the store's `AGENTS.md` (a copy on Windows: run setup again when `AGENTS.md` changes). Instructions it already has are treated as in step 2.
4. Update `~/.claude/settings.json`: allow `Bash(memo *)` and reading and editing `~/.agents/sumistack-memory/**` without a prompt, and set `autoMemoryEnabled: false` so that Claude Code does not keep a second memory other agents cannot see.

For Codex in `workspace-write` mode, setup prints the `writable_roots` entries to add to `~/.codex/config.toml`. It finally checks that the remote answers without a prompt; the hooks use your normal git credentials.

### Coming from 0.25 or Earlier

Those versions kept `MEMORY.md`, `notes/`, and `docs/` in each project and a shared `context/` folder. Now each project has `instruction.md` and `memory/`, and what holds for every project is in `AGENTS.md`. Nothing converts the files for you: ask an agent to go through them by the rules of the memo skill, which leaves far fewer lines than before. Until then the old files are listed at session start like any other, except that `MEMORY.md` is no longer handed over whole. Update the plugin on every machine that uses the store.

## When Memory Misleads

`memo map` prints what a session in the current project starts with, and `git log -p -- <file>` in the store shows who changed which line and when. Correct a wrong line or delete it, or ask the agent to. For a cleanup of everything, ask for one: the agent lists what it would delete, merge, or move, and does what you accept.

See [installation](install.md).
