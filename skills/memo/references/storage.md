# Storage, Sync and Commands

## Where Things Live

```text
~/.agents/sumistack-memory/           git clone of the user's private memory repository
  AGENTS.md                           the user's standing instructions; Claude Code and Codex load it themselves
  sessions.json                       which projects' session archives include the conversation
  context/                            the shared scope, seen from every project
    MEMORY.md, notes/, docs/, <area>/
  projects/<project>/
    MEMORY.md                         rules for most tasks in the project
    notes/<topic>.md                  one-line entries by topic
    docs/<name>.md                    long documents
    <area>/<area>.md, ...             a folder one skill or subject owns; the file named after it is its index
    sessions/<YYYY-MM>/<date>-<session>.json   one archive per session, written by the Stop hook
~/.agents/sumistack-state/synced      when this machine last synced; nothing else is kept outside the store
```

Everything under `context/` and `projects/` except `sessions/` is memory: plain Markdown that agents read and edit with their file tools.

## What a Session Receives

SessionStart (startup, resume, clear, compaction, fork) syncs the store and hands the agent one text, which `memo map` prints:

1. Three lines on how memory works here.
2. The body of `context/MEMORY.md` and of the project's `MEMORY.md`.
3. A map of every other memory file of both scopes, each with its `description`. A folder's index file is listed first. When the map would pass its limit, folders collapse to one line, largest first, and the agent opens the folder's index for the rest.

Nothing else is injected, and nothing is chosen by matching the prompt: the text depends only on the files.

## Limits

| What | Limit | Why this number |
| --- | --- | --- |
| A scope's `MEMORY.md` | 3,000 characters | Two of them plus the map stay under the 10,000 characters Claude Code passes from a hook, and near the 8 KB always-loaded index that kept full recall in Vercel's AGENTS.md evaluation |
| The file map | 2,500 characters | Same budget |
| An entry | 300 characters, one line | One fact per line is what a text search returns whole |
| A sentence in an entry | 25 words; a CJK character counts as half | ASD-STE100: 20 words for an instruction, 25 for a description |
| A notes file | 8,000 characters | Read whole before every edit, so it stays cheap |
| Any other memory file | 16,000 characters | The size past which Anthropic's memory tool truncates a file view; one read stays a few thousand tokens |
| A file's `description` | 160 characters, one line | It is paid for in every session |
| Memory files in one folder | 12 | A folder a reader can take in at a glance; past it, subfolders with an index |

The Stop hook checks the memory files a turn changed and, once per set of problems, sends the agent back to fix them; the same problems a second time are shown to the user instead. `memo check [--all]` runs the check on demand.

## Sync

Session start always syncs. The end of a turn syncs when a memory file changed since the last sync, or when only session archives did and the last sync is more than 30 minutes old.

A sync commits what changed on this machine, rebases onto the remote, and pushes; when the push is rejected because the remote moved, it starts again, at most three times. Memory files are plain text, so git merges them. When this machine and the remote changed the same lines, the rebase is aborted, nothing is pushed, and the message names the files: resolve it with `git pull --rebase` in the store. Any failure is shown to the user.

## Session Archives

The Stop hook rewrites the session's archive at the end of every turn: its token usage always, and the conversation (the user's and the agent's text, one line per tool call, secrets masked, no tool results or thinking) only for projects that `sessions.json` allows:

```json
{ "dialogue": "*", "except": ["work-project"] }
```

`dialogue` is `"*"` or a list of project names; without the file no conversation is archived.

## Project Names

The project name is the main repository root's directory name for Git repositories and linked worktrees, the common Git directory's name for separate metadata or bare repositories, and the directory name otherwise, normalized to lowercase with hyphens. Equal names share memory across machines and clones. A workspace whose own name has no memory belongs to the nearest parent directory below home whose name has some. Claude desktop's scratch workspaces share the project `scratch`.

## Commands

`memo <command>` in Claude Code, where the plugin's `bin/` is on PATH; `node <sumistack>/bin/memo <command>` elsewhere.

| Command | Effect |
| --- | --- |
| `map` | The text a session start hands over for this project |
| `search <word> [word...] [--sessions] [--limit <n>]` | Lines of this project's and the shared memory that hold the words; with `--sessions`, also the turns of past sessions that hold every word |
| `sessions [--limit <n>]` | This project's archived sessions, newest first |
| `session <id> [--turn <n>]` | The turns around turn n of one session, or its first turns |
| `check [--all]` | Check this project's and the shared memory, or every project's; exits 1 on a problem |
| `sync` | Sync now |
| `setup [<url>] [--yes]` | Clone or create the store and wire Claude Code and Codex to it, asking before each change |
