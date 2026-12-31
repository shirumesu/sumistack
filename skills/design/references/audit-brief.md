# Audit

For a system pass over an app too large to judge in one reading. One reviewer asked to "check the UI" returns a mixture of everything it happened to notice. Give each reviewer one lens; the lenses find different faults and rarely the same one.

| Lens | Question | Reads |
| --- | --- | --- |
| Flow | Does each action behave when it is slow, fails, repeats, or is abandoned? | [flow.md](flow.md) |
| System | Is each decision made once and used everywhere? | [tokens.md](tokens.md), [components.md](components.md), census output |
| Layout | Do insets, alignment, corners, and overflow follow from the containers? | [layout.md](layout.md), rendered screens |
| Life | Which stage of which element was never decided or built? | [lifecycle.md](lifecycle.md), [done.md](done.md), `gaps.mjs` output, any outside checklist the owner named |
| Look | What looks generated, heavy, or without a reason? | [generated.md](generated.md), [feel.md](feel.md), rendered screens |

Spawn one read-only subagent per lens, or per lens and area in a large app, on a model suited to reading, with the brief below. Freeze a copy of the code for them if other work continues, so their line numbers hold.

## Brief

```text
You audit UI code through one lens. Read only: do not edit files, and run no command that changes state or opens the app.

Lens: <name and question>
Read first:
- <reference files of this lens>
- <design docs index, foundations, components: paths>
- <token source files; for System, the census output>
- <rendered screens, if any exist>
Area: <directories>
Shared components live in: <directory>
Decisions the owner already made (do not reopen them): <list or "see the decisions log">

<Flow>    List every action in the area, then take each through the six probes.
<System>  Find, in this order: one role built more than once (cite every copy); raw platform APIs where a
          shared component exists; literals of a tokenized category (name the token each should take); one
          role mapped to different tokens; a token used for a role it is not meant for; a shared component
          restyled where it is used; platform defaults nobody decided; siblings that differ in
          height, radius, fill, border, or motion with no recorded reason.
<Layout>  Write the nesting tree with the current numbers, then report every place it breaks a rule.
<Life>    Fill in the coverage table, component by component: ten stages, keyboard, themes. Tick only what a
          render or a run showed you; write "code" where you only read a line that handles it. Report every
          empty cell.
<Look>    Go through the signs on each rendered screen. Name what the element tells the user, or that it
          tells nothing.

For each finding:
- file:line (every copy, for duplicates)
- what a user does and sees, in one or two sentences
- the layer the flaw lives in: token / pattern / component / one-off / context / screen
- the fix, with exact names and values, and other places with the same cause
- reach (how many use sites) and size (a line, a component, a flow)
- whether it brings code into line with the documented system, or changes what the product looks like or does
- "inferred" when you could not confirm it from the code

Report concrete findings only, widest reach first. Skip what is fine and anything you have not read.
End with what you could not judge without running the app. Write in <the owner's language>.
```

## After the Reports

1. **Verify.** Findings are leads. Open every cited line, and reproduce the serious ones in a throwaway test. Drop what the code contradicts; say how many.
2. **Merge.** Three findings with one cause are one fix at the layer that owns the cause.
3. **Decide each one**: adopt, decline, or ask the owner. Declining needs a reason ("a marketing-page effect", "the owner chose this on <date>"). An outside checklist is somebody else's taste until it passes the product's own principles; not applicable is a normal answer.
4. **Order by layer**: tokens and guards, shared components, patterns and flows, screens. Commit each layer apart.
5. **One writer per file** when the work is split.
6. **Report what was not adopted**, with the reasons, next to what was. The owner can only correct a decision they can see.
