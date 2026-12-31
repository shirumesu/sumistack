<div align="center">

<img src="assets/icon.png" alt="Sumistack" width="160">

<h3>Sumistack ~ 墨</h3>

<p><sub>Engineering Skills for Codex and Claude Code, with project memory kept outside your projects</sub></p>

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

How well a model does a task depends a great deal on what is in its context. A release checklist that comes along into a session about a button takes attention and gives nothing back. The Skills, the memory, and the Hooks of Sumistack are all shaped by that: what every session has to carry is kept short, the rest is read when it is needed, and what calls for an independent view goes to a subagent that has not seen the conversation.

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

This gives you only the Skills, not the Hooks or the `memo` command: no memory is handed over at session start, and nothing is reviewed, archived or synced.

</details>

<br>

## Components

### Skills

| Skill | What it does |
| --- | --- |
| consider | Talks an idea or a technology choice through the way a senior architect would: finds what is really being decided, and leaves the decision to you |
| design | Treats an interface as one system: from purpose and flow to values, components, and every state of an element, rendered and used before it is called done. Also sets up design systems, designs new looks, audits, and removes the generated look |
| inspect | For a bug, follows the call path from the symptom to the root cause and fixes it there. For a review, has a subagent that has not seen the conversation look for what the author cannot see, then checks every finding. Tells a fault in the code from a fault in the environment |
| explain | Explains a concept, algorithm, paper, code, or system until it is understood, or finds out why code came to be this way. Starts from the problem in everyday words, goes as deep as the research when you want it, and builds a page to try when that helps |
| write | Text for other people: email, READMEs, documentation, release notes, pull requests, interface copy. Decides who reads it and what they need not be told before writing |
| flowit | Decides whether something should be a skill, where it lives, and what goes in it, by what it costs in context. Leaves scaffolding and packaging to skill-creator |
| memo | Keeps project memory: what is worth recording, where, and what to delete |

### Memory

Memory is plain Markdown in a private git repository of your own, cloned to `~/.agents/sumistack-memory` and divided by project. Nothing is added to a project:

```text
~/.agents/sumistack-memory/
  AGENTS.md                your instructions for every project
  sessions.json            which projects' session archives include the conversation
  projects/<project>/
    instruction.md         rules most tasks in this project need
    TODO.md                what is still open
    ARCHITECTURE.md        the overall structure, and the reasons the code does not show
    memory/<topic>.md      notes only some tasks need
    skills/<name>.md       this project's own skills, made only when you agree
    design/                design docs, kept by the design skill
    sessions/              one archive per session, written by a hook
```

A file is created when there is something to put in it. At session start the agent gets `instruction.md` whole, and one line for each other file: its path, and when to read it. `memo map` prints that text.

What the code, a comment, the git log, or the docs can tell an agent is not recorded. Neither are pitfalls: every session would carry them, few would use them, and the one that meets a pitfall usually gets past it. The full rules are in [memo](skills/memo/SKILL.md).

### Hooks

| When | What it does | Host |
| --- | --- | --- |
| Session start | Syncs the store and hands over the text above, and `AGENTS.md` too when the host has no global instruction file | Both |
| A subagent starts | One line: which file has the project's rules | Claude Code |
| A memory file is read or edited | One line when it is too long or names a file that is gone; each problem once a session | Claude Code |
| End of each turn | Archives the session and syncs. When the turn changed memory, a subagent that has not seen the conversation reviews it, and only deletes, joins, or moves text | Both; the review in Claude Code only |

### The memo command

| Command | What it does |
| --- | --- |
| `memo map` | Print what a session start hands the agent |
| `memo search <words> [--sessions]` | Find lines in this project's memory; with `--sessions`, past sessions too |
| `memo sessions`, `memo session <id>` | List past sessions; read part of one |
| `memo check [--all]` | Find memory files that are too long, lack a description, or name files that are gone |
| `memo sync` | Sync now |

After installing the plugin, run this once per machine in a terminal (needs Node.js 22.13 or newer; it shows each change and asks before applying it):

```shell
node <sumistack>/bin/sumistack.mjs memo setup <your-private-repository-url>
```

What setup changes, how sync works, and how to read and correct memory yourself: [usage notes](docs/spec.md).

<br>

## Acknowledgments and license

- [superpowers](https://github.com/obra/superpowers), [gstack](https://github.com/garrytan/gstack), [Waza](https://github.com/tw93/waza), [mattpocock/skills](https://github.com/mattpocock/skills), [pstack](https://github.com/cursor/plugins/tree/main/pstack)
- design draws on the practice of [impeccable](https://github.com/pbakaus/impeccable), [emilkowalski/skills](https://github.com/emilkowalski/skills), [interface-design](https://github.com/Dammyjay93/interface-design), [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better), [the shadcn/ui skill](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn), [design.md](https://github.com/google-labs-code/design.md) and [vibedesign.tips](https://vibedesign.tips/)
- Some of the signs in `skills/design/references/generated.md`, and choosing fixes one by one, are adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky; that part stays under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Released under the [MIT](LICENSE) license. The update history is in [CHANGELOG.md](CHANGELOG.md).
