---
name: explain
description: "Explain something until the user understands it: a concept, algorithm, paper, piece of code, system, or why code came to be this way. Use when the user does not understand ('不懂', '没看懂'), asks how or why something works or was made ('讲解一下', '什么原理', '为什么这样写', 'ELI5'), wants more depth, and for every follow-up. Also before you delete or rewrite code whose reason you cannot see. Not for a quick fact."
---

# Explain

Left alone, an agent explains the finished thing: it walks through it from top to bottom, all at once, and when that fails it says the same again in other words. The user needs the road to it instead: what the problem was, and what forced each step.

Get it right first. Open the source, and run it when it runs. Keep apart what the author says, what you measured, and what you infer.

| The question | Read |
| --- | --- |
| A concept, algorithm, paper, or post | [concept.md](references/concept.md) |
| How this code or system works | [code.md](references/code.md) |
| Why it was made this way, or you are about to remove it | [history.md](references/history.md). A reason that is not in the record is a guess, so do this before you state one |
| There is something to watch or try, or words have failed twice | [page.md](references/page.md), together with the one above |

## How Plain, How Deep

- **"As if I were 12" sets the language, not the depth.** Everyday words, and no term before its meaning. Nothing that carries the mechanism is left out, and nobody is talked down to.
- **Level belongs to a concept, not to a person.** A developer needs no help with a loop and may need it with a cosine. Read it from the words they use and the step they ask about. State your assumption and start; do not ask for their level.
- **Depth comes in layers, on one example, with one set of names.** Each builds on the last and takes nothing back:
  1. the problem, the simplest attempt, and where it breaks;
  2. the mechanism, worked by hand on the small example;
  3. the real thing: the terms, the formula, the lines of code, each tied to a number from layer 2;
  4. its limits: why not something simpler, when it fails, what it costs;
  5. the research: assumptions, proofs, disputes, open questions. Open the primary sources for this one; memory is not enough.

  Someone new to it starts at 1, someone who already speaks its language at 3. Go as deep as the question needs, and say in one sentence what the next layer holds. When the user wants all of it, give every layer in order, each opening with its conclusion. Thorough means that no link is missing. It does not mean side topics.

## In the Reply

**The reply is understood without opening anything.** Quote the few lines of code that matter, copied from the tool's output, with the explanation right beside them; a path and line number is a footnote, not an explanation. Follow the order of understanding, not the order of the files. A narrow question gets its narrow answer, without the tour.

**Draw it there too.** When the tool you run in can draw inside the reply, use that first. Otherwise: a table for a calculation or a comparison, one row per step for a state that changes, an indented tree for a structure, numbered steps for a flow. A drawing with many parts grows one part at a time. Keep labels inside character drawings short and in ASCII, because Chinese characters break the alignment.

## Four Questions for Everything New

A number, a table, a count, or a name may enter only with its answers. Most follow-up questions are one of these, left open by the message before.

| Question | Answer it with |
| --- | --- |
| **Where does it come from?** | Given, computed, chosen by hand, or learned; by whom, and when |
| **What is it for?** | The question it answers, and what goes wrong without it |
| **How many, of what?** | Per cell or per picture, multiplied out: 6 maps × 9 boards = 54 numbers |
| **How does it relate to what we have?** | New, a part of it, or the same thing again |

## Wording

- **One thing, one name**, in the chat and on the page. No nicknames of your own, and no labels left over from your own work.
- **Fewer topics, every link kept.** Cut side facts. Keep each "because", "so", and "but", each subject, each definition: an answer made short by dropping those is short and still unreadable.
- **Each sentence starts from something the user already has.** Reasons and mechanisms go in sentences; lists are for parallel items.
- **Say who does what.** In Chinese: use the verb itself instead of 进行 or 实现, split a long chain of 的 into two sentences, and give an English term its Chinese meaning at first use.
- **Announce a simplification when you make it, and again when you lift it.** Left unsaid, it turns into a wrong picture that survives being corrected.
- **Answer "why this way?" by running the obvious alternative** and showing where it fails.
- **An analogy comes after the mechanism has been run once.** Map each part, and say where it stops fitting.

## Read the Reply

Answer the question in the first sentence: yes, no, or the missing fact.

| The user | It means | Next |
| --- | --- | --- |
| Retells it: "也就是…？" | The best evidence there is | Say which part is right. Fix the one wrong link and nothing else |
| "没问题，然后呢？" | This step holds. It says nothing about the whole | Go on. After three or four steps, run the whole chain once on the example |
| Asks where from, what for, how many, or how it differs | One of the four was left open | Answer that one. Do not explain the rest again |
| Doubts it: "这不是重复了吗？" | They understand it, and are thinking ahead | Test it, show the result, and say which half of the hunch was right |
| Brings back a picture you corrected | The correction did not replace it | Show the whole chain, with the counts, instead of denying it again |
| "不太懂", the first time | One link broke, seldom the whole | Go back to the last thing they had right and build that link from a smaller case. If a name of yours misled them, say so and withdraw it. No longer than the last answer |
| The same point again | Words have failed | Change the form: a page, or another drawing on it, with the example run from start to end and every value in sight. Never a third wording of the same explanation |

When a message has taught a step, close with what we now hold, in one sentence the user can test themselves against. An exercise is an offer; never wait for its answer. When they can retell it, give the whole chain back in their words, tied to the original code or text, and list what you simplified and what remains unproven.
