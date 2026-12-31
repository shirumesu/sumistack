---
name: flowit
description: "Decide whether something should become a skill, where it should live, and what belongs in it, judged by what it costs in context. Use when writing, shortening, merging, or reviewing a skill, when a procedure or correction keeps coming back ('写成 skill', '固化下来'), and for project skills. Scaffolding, packaging, and evals are left to a skill creator."
---

# Flowit

A skill is paid for by every session that carries it and helps only the ones where it changes what the model does. Most of what goes into skills the model would have done anyway; that part costs attention and returns nothing. So the work is mostly choosing what to leave out, and putting the rest where only those who need it will pay.

## Should It Be a Skill?

- **Something cheaper may hold it.** Go through "Does It Belong Here?" in the memo skill first: the code, a comment, a lint rule that already exists, the script or document of the process, a line in the instruction, a short note.
- **It has come back**, at least twice, or the user wants to keep a way of working that went well.
- **The model gets it wrong without it.** You have seen that happen. Imagining it is not enough.
- **No skill has the job yet.** If one does, change that one. Two skills for one job, loaded together, are followed worse than either alone.

What must hold every single time is not a skill: a skill can be missed. That is a hook or an existing check.

## Who Pays for It

| Layer | Paid by | What goes there |
| --- | --- | --- |
| Description | Every session, used or not | What it does and when to use it, the most common words first; when not, only where it could be confused with another. Under 400 characters |
| `SKILL.md` | Every use, until the session ends | What all uses need, the most important first |
| `references/` | The uses that take that branch | One branch per file. The link says when to read it |
| `scripts/` | Only their output | What has one right answer: counting, checking, converting |
| A subagent | Only its reply | Reading a great deal, or a view that must not know the conversation |

Ask of each sentence: would the model do this wrong without it? Then ask what share of the uses need it, and move it down a layer when that is not most of them.

## Where It Lives

- **It holds across projects:** a skill in the user's plugin or skills folder.
- **It belongs to one project:** `skills/<name>.md` in that project's memory folder, and only after the user agrees. It is not registered with the tool. A session finds it by one line at its start, so the `description` in its frontmatter says when to open it: "Read before adding a data source". It is one file under 16,000 characters.

## What to Write

- **Start from what happened**: the user's corrections in their own words, the command that failed, the session that worked. Skills a model writes from its general knowledge tend to make results worse.
- **Say what good looks like and how to judge it.** Number the steps only where their order matters. A model follows a checklist to the letter, including the items that do not apply.
- **Give the reason with the rule**, in half a sentence. It is what lets the rule be applied to a case you did not foresee.
- **Describe what to do.** Keep "do not" for real boundaries.
- **Leave the form of the answer open** unless something reads it by machine. A template gets filled whether or not there is something to say.
- **Generalize one step from the case, not three.** Name the kind of situation it came from, and leave out what was peculiar to one machine, one app, or one afternoon.
- **One worked example** where the result is hard to describe. It will be imitated in every detail, the bad ones included.
- **Write plainly.** Whole sentences, no capitals for emphasis, no rule said twice.

## Changing One

Delete and merge; rewrite as little as you can. A sentence that came from a real correction looks odd to someone who was not there, and it is the first thing a rewrite smooths away. Tell the user what you took out. Afterwards, let real use decide: when it goes wrong, fix the sentence that caused it, and drop a skill that nothing calls any more.

Read [limits.md](references/limits.md) before you rely on a length, on a description being seen, or on what survives compaction.
