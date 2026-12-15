# Audit Brief

For a system pass over an app too large to read in one context. Spawn one read-only subagent per area (a feature folder, or one component class across the app) with this brief, placeholders filled. Give every subagent the same rules so their findings compare. Use the host's subagent tool on a model suited to reading; findings are leads, so open the cited lines yourself before acting on any of them.

```text
You audit UI code against its own design system. Read only: do not edit files, and run no command that changes state.

Read first:
- <design docs index, foundations, components: paths>
- <token source files>
- <path to done.md>
- Census output for this area: <path or pasted report>

Area: <name: directories or files>
Shared components live in: <directory>
Decisions the owner already made (do not reopen them): <list or "see the decisions log">

Find, in this order:
1. One role built more than once: two implementations of the same element (a dialog, a row, a chip, an input treatment). Cite every copy.
2. Raw platform widgets or APIs used at a use site where a shared component exists, or where three or more use sites repeat the same styling.
3. Literal values of a tokenized category at use sites. Name the token each should take. Bundle a screen's off-scale spacing into one finding.
4. One role mapped to different tokens in different places (the same kind of surface with two durations, two radii, two elevations).
5. Items of done.md a component lacks: a missing state, no keyboard path, no reduced-motion form, a context it was never built for. Cite the item.
6. Platform defaults nobody decided: a default transition, ripple, focus ring, border, or padding showing through.
7. Imbalance within a class: siblings that differ in height, radius, fill, border, or motion with no recorded reason.

For each finding:
- file:line (every copy, for duplicates)
- what a user sees, in one sentence
- the layer the flaw lives in: token / one-off / component / context / local
- the fix with exact names ("Duration(milliseconds: 240) → motion.surfaceEnter", "inline panel → FloatingSurface")
- reach: how many use sites the fix touches
- whether it brings code into line with the documented system, or changes what the product looks like

Report concrete findings only. Skip what is fine and anything you have not read. Order by reach, widest first. At most 12 findings, under about 800 words. Write in <user's language>.
```
