# Storage, Sync, and Hooks

## Files

```text
~/.agents/sumistack-memory/                    git clone of the user's private repository
  AGENTS.md                                    the user's instructions for every project
  sessions.json                                which projects' archives include the conversation
  projects/<project>/                          one project's memory; see the skill
    sessions/<YYYY-MM>/<date>-<session>.json   one archive per session
~/.agents/sumistack-state/                     this machine only: time of the last sync, known project folders,
                                               and what the hooks remember about each session for 30 days
```

The project name is the directory name of the repository's main root, in lowercase with hyphens; linked worktrees share it. A folder that is no repository goes by its own name. A workspace whose name has no memory belongs to the nearest parent directory below home whose name has some. A session has no project in the home directory, or in the folder a host makes for a chat opened without one: it is given no memory, and is not archived. Equal names share memory across machines, and a clone under another directory name is another project.

## Hooks

| Event | What happens | Where |
| --- | --- | --- |
| Session start | Without a store, asks the agent to tell the user the setup command, in new sessions of a project. Otherwise syncs. Hands over `instruction.md` and the list of other files, computed from the files each time. A resumed session gets them again only if they changed. When the tool has no global instruction file (`~/.claude/CLAUDE.md`; `~/.codex/AGENTS.override.md` or `AGENTS.md`) or is unknown, also hands over the store's `AGENTS.md` | Claude Code, Codex |
| Subagent start | One line: where `instruction.md` is. Not for Explore, Plan, and forks | Claude Code |
| A memory file is read or edited | One line when the file is over its limit, or names a file that is gone; each problem once a session | Claude Code |
| End of a turn | Archives the session and syncs. When the turn changed memory (other than `TODO.md` and `design/`) and no subagent is still working, asks the agent to start the reviewer | Claude Code; the archive and sync also in Codex |

## Limits

| What | Characters | Why |
| --- | --- | --- |
| `instruction.md` | 3,000 | Every session pays for it |
| The list of other files | 2,500 | The same. With the instruction it stays under the 10,000 Claude Code accepts from a hook |
| `description` | 160 | It is one line of that list |
| Any other memory file | 16,000 | One read returns it whole |

## Sync

A sync commits what changed here, rebases onto the remote, and pushes; when the remote moved meanwhile it tries again, at most three times. Session start always syncs. The end of a turn syncs when memory changed, or when only archives did and the last sync is over 30 minutes old. When this machine and the remote changed the same lines, nothing is pushed and the message names the files. Tell the user, and resolve it (`git pull --rebase` in the store) only when they ask.

## Session Archives

The archive is rewritten at the end of every turn. It always says when the session ran and how many turns it had. It holds the conversation (both sides' text, one line per tool call, secrets masked, no tool results or thinking) only for projects that `sessions.json` allows. `dialogue` is `"*"` or a list of project names; without the file no conversation is archived.

```json
{ "dialogue": "*", "except": ["work-project"] }
```

## Commands

`memo --help` lists them. Where the plugin's `bin/` is not on PATH, run `node <sumistack>/bin/memo <command>`.
