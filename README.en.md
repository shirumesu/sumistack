<div align="center">

<img src="assets/icon.png" alt="Sumistack" width="160">

<h3>Sumistack ~ 墨</h3>

<p><sub>Small Skills for Codex and Claude Code, plus a knowledge store that lives outside the project</sub></p>

<p>
  <a href="https://github.com/shirumesu/sumistack/releases"><img alt="Version" src="https://img.shields.io/github/v/release/shirumesu/sumistack?label=Version&color=22B388"></a>
  <img alt="Host" src="https://img.shields.io/badge/Host-Codex%20%7C%20Claude%20Code-0F5C46">
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/github/license/shirumesu/sumistack?label=License&color=0F5C46"></a>
</p>

<h4>
  <a href="#installation">Installation</a> &nbsp;｜&nbsp;
  <a href="#components">Components</a> &nbsp;｜&nbsp;
  <a href="https://github.com/shirumesu/sumistack/issues">Report an issue</a>
</h4>

English | [简体中文](README.md)

</div>

## Installation

### Buy it with Earth Online gold

Send this to your agent:

```text
Fetch and follow instructions from https://raw.githubusercontent.com/shirumesu/sumistack/refs/heads/main/docs/install.md
```

### Free install

<details>
<summary><b>Codex</b></summary>

```shell
codex plugin marketplace add https://github.com/shirumesu/sumistack.git
```

Then enable `sumistack` in Codex's plugin manager. Restart, and it takes effect in a new session.

</details>

<details>
<summary><b>Claude Code</b></summary>

```shell
/plugin marketplace add shirumesu/sumistack
/plugin install sumistack@sumistack
```

</details>

<details>
<summary><b>Other tools that support Skills</b></summary>

Download [sumistack-skills.zip](https://github.com/shirumesu/sumistack/releases/latest/download/sumistack-skills.zip) and unzip it into the directory the tool reads Skills from, or clone it and update later with `git pull`:

```shell
git clone https://github.com/shirumesu/sumistack.git <skills-dir>/sumistack
```

This gives you only the Skills, not the Hooks or the `memo` command: no memory is handed over at session start, and nothing is checked, archived or synced.

</details>

<br>

## Components

### Skills

| Skill | What it does |
| --- | --- |
| consider | Before you start, judge whether it is worth doing, how to do it, and what the choice locks in |
| memo | Keep what the code cannot tell as Markdown files outside the project: your preferences and corrections, pitfalls that will recur, and the procedures and specs that do not fit in a line. Synced across machines and agents through a git repository; agents read and edit the files with their own tools, and a mechanical check runs at the end of each turn |
| diagnose | Get a command that reproduces the problem, find the root cause, then fix it |
| inspect | Review the change against the original request with a subagent in a fresh context. Runs when you ask, and the agent runs it once before reporting done when the request has several explicit requirements or comes from a written spec, issue or plan |
| why | Find out why code is the way it is from commits, pull requests, issues and memory, with citations, keeping the record apart from inference and checking whether the original reason still holds |
| teach | Explain an algorithm, a paper, code or a system until it is understood: start from the problem, one step at a time, on an example small enough to check by hand; read your replies for what is still missing, and change the form when the same point fails twice; when there is something to see, build an interactive HTML page designed for that subject |
| design | A design-engineering process that takes product UI from purpose to finished: every element gets its whole life written down before its code (appear, rest, hover, press, busy, done, failed, selected or unavailable, changing content, leave), not only its look at rest; building a design system from nothing takes nine phases, each with a result and a gate; a product without one can start from a ready set of values (spacing, radius, type, color, motion) and a sample page that shows them; also covers app-wide audits and designing a look from nothing, and comes with two scripts, one that counts hard-coded values and one that finds unfinished places and signs of generated design |
| deslop | Strip the AI-generated look from a product that already has a design language: audit each screen for bold small text, meaningless color, sparkle icons, repeated status, and off-grid spacing; you pick item by item, and only the picks are applied and written back to the design docs |

### Memory

Memory is plain Markdown kept outside your projects, in a private git repository of your own cloned to `~/.agents/sumistack-memory`. Nothing is added to a project:

```text
~/.agents/sumistack-memory/
  AGENTS.md                     your standing instructions, loaded by Claude Code and Codex themselves
  sessions.json                 which projects' session archives include the conversation
  context/                      the scope every project shares; same structure as below
  projects/<project>/
    MEMORY.md                   rules that apply to most tasks in this project, handed over whole at every session start
    notes/<topic>.md            one-line entries by topic: pitfalls, facts, pointers
    docs/<name>.md              what does not fit in a line: procedures, plans, references
    design/ and the like        a folder that one skill or subject owns; the file named after the folder is its index
    sessions/                   one archive per session, written by a hook
```

A new kind of memory is a new folder. Agents read and edit these files with their own file tools, so every read and every change shows in the conversation, and you can open or edit the same files on GitHub or in any editor.

**At every session start** a hook hands the agent one fixed text: the two `MEMORY.md` files (shared and this project's) and one line for every other memory file saying when to read it. What is handed over depends only on the files, never on matching your prompt; `memo map` prints it.

**Writing has mechanical limits.** At the end of each turn a hook checks the memory files that turn changed and sends the agent back to fix what fails:

| Limit | Value |
| --- | --- |
| One `MEMORY.md` | At most 3,000 characters |
| One entry | One line, at most 300 characters, ending in `[user date]` (you said it) or `[agent date]` (the agent concluded it, and must add `Why:` with what it saw) |
| One sentence of an entry | At most 25 words, a CJK character counting as half; one instruction per sentence, condition first (from ASD-STE100 Simplified Technical English) |
| A file under `notes/` | At most 8,000 characters; headings and entries only |
| Any other memory file | At most 16,000 characters, opening with a `description` line that says when to read it (at most 160 characters) |
| One folder | At most 12 memory files; past that, subfolders with an index |

What earns an entry, where it goes and how to word it are in the [memo skill](skills/memo/SKILL.md); the source of each number is in the [usage notes](docs/spec.md).

**Past sessions** are archived per project (`sessions.json` decides which projects keep the conversation text). `memo search <words> --sessions` finds the past turns that hold the words, and `memo session <id> --turn <n>` reads around one.

### Hooks

| When | What it does |
| --- | --- |
| Session start | Sync the store; hand over the two `MEMORY.md` files and the file map |
| End of each turn | Check the memory files the turn changed, archive the session, sync when something changed; a failure is shown to you |

### The memo command

| Command | What it does |
| --- | --- |
| `memo map` | Print what a session start hands the agent |
| `memo search <words> [--sessions]` | Find lines in this project's and the shared memory; with `--sessions`, past sessions too |
| `memo sessions`, `memo session <id>` | List past sessions; read part of one |
| `memo check [--all]` | Check memory files against the limits above |
| `memo sync` | Sync now |

Sync is ordinary git: commit what changed here, rebase onto the remote, push. When two machines changed the same line it stops and names the files; resolve it with `git pull --rebase` in the store.

There is one `AGENTS.md`: `~/.claude/CLAUDE.md` holds the single line `@~/.agents/sumistack-memory/AGENTS.md`, and `~/.codex/AGENTS.md` links to the same file.

After installing the plugin, run this once per machine in a terminal (needs Node.js 22.13 or newer; it shows each change and asks before applying it):

```shell
node <sumistack>/bin/sumistack.mjs memo setup <your-private-repository-url>
```

A machine upgraded from 0.21 or earlier runs it once more: it removes the memo MCP server those versions registered and changes Claude Code's permission rules to allow reading and editing the store's files. Tidy by hand with `/sumistack:memo tidy`. See the [usage notes](docs/spec.md).

<br>

## Acknowledgments and license

- [superpowers](https://github.com/obra/superpowers), [gstack](https://github.com/garrytan/gstack), [Waza](https://github.com/tw93/waza)
- design draws on the practice of [impeccable](https://github.com/pbakaus/impeccable), [emilkowalski/skills](https://github.com/emilkowalski/skills), [interface-design](https://github.com/Dammyjay93/interface-design), [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better), [the shadcn/ui skill](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn), [design.md](https://github.com/google-labs-code/design.md) and [vibedesign.tips](https://vibedesign.tips/)
- deslop is adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky; `skills/deslop/` stays under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Released under the [MIT](LICENSE) license. The update history is in [CHANGELOG.md](CHANGELOG.md).
