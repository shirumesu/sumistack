# Limits

Checked on 2026-12-31 in each tool's documentation or source. They change often: check again before you rely on one that decides something.

| What | Claude Code | Codex |
| --- | --- | --- |
| `name` | At most 64 characters: lowercase letters, digits, hyphens; the same as the folder | The same |
| `description` | At most 1,024 characters by the shared standard. In the listing, a skill is cut at 1,536 characters | The same standard. Since 0.176 the listing leaves descriptions out by default, so the name alone has to carry the meaning |
| All descriptions together | About 1% of the context window. Over that, the descriptions of the least used skills go first | |
| `SKILL.md` | Under 500 lines is the advice. It is one message, read once and not read again | |
| After the conversation is compacted | The first 5,000 tokens of each skill that was used come back, 25,000 for all together, the latest first | Not documented |
| Text a hook adds | 10,000 characters; beyond that a preview of 2,000 | About 2,500 tokens, more with `additionalContextLimit` |
| `AGENTS.md` | Read natively when there is no `CLAUDE.md` in the folder or above it | Read at every level from the repository's root down to the folder the session starts in |

Sources: <https://code.claude.com/docs/en/skills>, <https://code.claude.com/docs/en/hooks>, <https://code.claude.com/docs/en/memory>, <https://agentskills.io/specification>, <https://github.com/openai/codex/blob/main/codex-rs/features/src/lib.rs>.
