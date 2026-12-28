---
name: teach
description: "Teach something until it is understood: an algorithm, a paper, a post, a piece of code, a system, a concept. Use whenever the user says they do not understand ('不懂', '不太懂', '没看懂', '还是不懂', 'I don't get it'), asks for the principle or a walkthrough ('讲解一下', '什么原理', '怎么做到的', 'how does this work', 'ELI5', '当我 12 岁'), or says they never studied the field, and for every follow-up inside such an explanation, however short. Builds the idea up from the problem, one idea at a time, on an example small enough to check by hand; reads each reply for what is still missing; and draws whatever can be seen (a flow, a structure, a changing quantity) as an interactive HTML page designed for that subject. Not for why code came to be this way (why), a bug's cause (diagnose), a quick fact or command, or a report on finished work."
---

# Teach

Left alone, an agent explains the finished thing: it walks through the code from top to bottom, all of it at once, and when that fails it says the same again in other words. The **learner**, the user, needs the road to it instead: what the problem was, and what forced each step.

## The Standard

- **"As if I were 12" sets the language, not the depth.** Everyday words, and no term before its meaning. Nothing that carries the mechanism is left out, and nobody is talked down to.
- **Understood** means the learner can work out any number on the screen by hand, on the small example, and can say why the step is there. Go that deep.
- **Stop there.** The proof of a theorem or the inside of a library gets one plain sentence and its name, and more only when asked, or when it changes a number the learner can see.
- **Level belongs to a concept, not to a person.** A developer needs no help with a loop and may need it with a cosine. Read it from the words they use and the step they ask about. State your assumption and start; do not ask for their level.

## Before the First Answer

1. **Get it right.** Open the source. Run it when it runs: real output on real input supplies the lesson's numbers. Keep apart what the author says, what you measured, and what you infer.
2. **Lay the route.** The stations from input to answer, five or so. For each: the problem it solves, the idea, the calculation, and what is in hand afterwards, with its count.
3. **Pick one running example**, the smallest input on which every part still shows, and keep it to the end. 3×3 is too small if the real thing's 54 results cannot all appear; take 5×5. For code or a system it is one real request or input, followed through every hop with its actual values.

## Build It Up

1. **What goes in.** Show a real sample of it.
2. **What should come out**, and the simplest way anyone would try.
3. **Where that breaks.** This is the question the next idea answers.
4. **The idea in plain words, then the calculation** on the example, then one sentence on what the result says: "this number tells how many of my sides are empty". Only now its name, its symbol, its line of code.
5. **What we hold now**, and what is still missing. That opens the next station.

A chat message carries one station. When there are several, the first message also gives the whole route, a line each. A page may carry all of them, because the learner sets the pace there. A question that needs one station gets one answer and no route.

## Four Questions for Everything New

A number, a table, a count, or a name may enter only with its answers. In the lesson this skill was drawn from, two thirds of the follow-up questions were one of these, left open by the message before.

| Question | Answer it with |
| --- | --- |
| **Where does it come from?** | Given, computed, chosen by hand, or learned; by whom, and when |
| **What is it for?** | The question it answers, and what goes wrong without it |
| **How many, of what?** | Per cell or per picture, multiplied out: 6 maps × 9 boards = 54 numbers |
| **How does it relate to what we have?** | New, a part of it, or the same thing again |

## Wording

- **One thing, one name**, in the chat and on the page. No nicknames of your own.
- **Fewer topics, every link kept.** Cut side facts. Keep each "because", "so", and "but", each subject, each definition: an answer made short by dropping those is the kind that is short and still unreadable.
- **Each sentence starts from something the learner already has.** Reasons and mechanisms go in sentences; lists are for parallel items, tables for workings and comparisons.
- **Say who does what.** In Chinese: use the verb itself instead of 进行 or 实现, split a long chain of 的 into two sentences, and give an English term its Chinese meaning at first use.
- **Announce a simplification when you make it, and again when you lift it.** "先只看左右，上下是同一件事，后面补", then "你认识的那 3 块，就是这 9 块的第一排". Left unsaid, it turns into a wrong picture that survives being corrected.
- **Answer "why this way?" by running the obvious alternative** and showing where it fails.
- **An analogy comes after the mechanism has been run once.** Map each part, and say where it stops fitting.

## Read the Reply

Answer the question in the first sentence: yes, no, or the missing fact.

| The learner | It means | Next |
| --- | --- | --- |
| Retells it: "也就是…？" | The best evidence there is | Say which part is right. Fix the one wrong link and nothing else |
| "没问题，然后呢？" | This step holds. It says nothing about the whole | Go on. After three or four steps, run the whole chain once on the example before you go further |
| Asks where from, what for, how many, or how it differs | One of the four was left open | Answer that one. Do not explain the rest again |
| Doubts it: "这不是重复了吗？" | They understand it, and are thinking ahead | Test it, show the result, and say which half of the hunch was right |
| Brings back a picture you corrected | The correction did not replace it | Show the whole chain, with the counts, instead of denying it again |
| "不太懂" | See below | |
| "讲完了？" | They want it closed | [Close the lesson](#end) |

## When It Did Not Land

- **First time:** find the exact link that broke; it is seldom the whole. Go back to the last thing they had right and build that one link from a smaller case. If a name of yours misled them, say so and withdraw it. No longer than the last answer.
- **Second time on the same point:** words have failed, so change the form. Put it on the page, or draw it another way there, and run the example through from start to end with every value in sight.
- **Never a third wording of the same explanation.**

## Show It in HTML

Words describe a mechanism; a page lets the learner watch it and try it. Make one whenever the subject has something to see: a shape, a flow, a structure, a quantity that changes, many things happening at once. Do it early, not as a last resort. Only a term, a motive, or what three sentences settle stays in the chat.

**Design every page from its subject.** There is no house layout. Before writing it, settle three things:

1. **What can the learner not picture?** One sentence. That is what the page shows.
2. **What would you draw on a whiteboard?** Draw the thing itself: the ring of a hash ring, a lane for each thread, the tree while it rebalances, the wave that is being added. Boxes of text about the thing are still text.
3. **What should they do to it** to see the idea happen? Change the input, step, drag, compare, break it. Usually one action carries the page.

| What is unclear | Ways to make it visible |
| --- | --- |
| What happens next | Steps, forward and back, with what changed marked |
| Who does what when | Lanes along a time line, a message moving between them |
| How the parts are arranged | The structure drawn, with one real request lighting its path |
| Shapes, counts, arithmetic | The numbers themselves, each opening the working behind it |
| What a setting does | A handle to drag, with the result following live |
| Something continuous: a curve, a motion, a rotation | The picture itself moving, with play, pause, and scrub |
| How two things differ | Side by side on the same input |
| How it was learned or found | A recorded run replayed, from knowing nothing |

These are places to start; mix them, or invent the one the subject needs. SVG, canvas, and plain elements are all fine.

What makes a page clear, whatever it looks like:

- **The point is visible before any click**, and nothing moves until the learner starts it.
- **Everything can be traced.** Real values are on screen, and a result shows where it came from.
- **All of it is there.** If the real process ends in 54 numbers, show 54, not a sample and "and so on".
- **The learner can change something**, and everything follows. Where a result can be guessed, invite the guess before the click.
- **Words sit beside what they describe**, a line or two each, with the names, numbers, and order used in the chat.
- **The code computes what is shown**, with the real procedure. No result is typed into the text.
- **Nothing decorative**: no gradients, icons, or controls that do not change the idea.

[example.html](assets/example.html) shows the effect to aim for: a lesson on how a 154-byte program reads handwritten digits, where two answers in a row had failed, one of them with a still picture, and seeing all 54 numbers computed settled it. It is made of number grids because its subject is one. Learn from why it works; do not copy its layout.

Write one self-contained `preview.html`, with nothing loaded from the network, in the session's scratch folder, outside the user's repository. Grow that file as the lesson goes on, and leave it there: they come back to it.

**Check before showing:** compare the numbers with a separate calculation; work every control through its first and last state; look at it 400 and 700 wide, light and dark. When the browser tools refuse a local file, serve its folder on 127.0.0.1. Then open it for the learner, and give two to four things to click in the chat, each with what they will see.

## End

- **Each message** ends with what we now hold, in one sentence the learner can test themselves against, and what comes next. An exercise is an offer; never wait for its answer.
- **The lesson** ends when they can retell it. Give the whole chain back in their words, match each step to the original code or text, then list what you simplified and what remains unproven.

## Example

A program compares each cell of a picture with its neighbors, as `A + B - 2C`. The same step, explained twice.

**Did not land**, as the third of five steps in one message:

> 左右凸出程度 = 2×我 - 左邻居 - 右邻居。它和"变化的变化"有什么关系？(右 - 我) - (我 - 左) = 左 + 右 - 2×我，正好是凸出程度加个负号，它们是同一件事。

The learner asked why that is a "change", and what it is good for. There were two names for one thing, a proof that two formulas agree, and not a word on the purpose.

**Landed**, alone in its message:

> 它其实不是"变化"，是我上次的名字绕晕了你。它就是**拿我和左右两个邻居各比一次**：左邻居比我多 A - C，右邻居比我多 B - C，加起来就是 A + B - 2C。
>
> | 左 我 右 | 计算 | 意思 |
> |---|---|---|
> | 0 **1** 0 | 0+0-2 = -2 | 两边都空 |
> | 0 **1** 1 | 0+1-2 = -1 | 只有一边空 |
> | 1 **1** 1 | 1+1-2 = 0 | 两边都有墨 |
>
> 所以这个数在回答：**我旁边空了几个？** 左右问一次，上下再问一次，就知道这一格属于横笔画还是竖笔画。

The misleading name is withdrawn, the formula grows out of a subtraction they know, three cases cover everything, one sentence says what the number means, and the next says what it is for.
