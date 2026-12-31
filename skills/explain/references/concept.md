# A Concept, Algorithm, or Paper

## Before the First Answer

1. **Lay the route.** The stations from input to answer, five or so. For each: the problem it solves, the idea, the calculation, and what is in hand afterwards, with its count.
2. **Pick one running example**, the smallest input on which every part still shows, and keep it to the end. 3×3 is too small if the real thing's 54 results cannot all appear; take 5×5. Real output on real input supplies its numbers.

## Build It Up

1. **What goes in.** Show a real sample of it.
2. **What should come out**, and the simplest way anyone would try.
3. **Where that breaks.** This is the question the next idea answers.
4. **The idea in plain words, then the calculation** on the example, then one sentence on what the result says: "this number tells how many of my sides are empty". Only now its name, its symbol, its line of code.
5. **What we hold now**, and what is still missing. That opens the next station.

**Pace.** While somebody is finding their way in, a message carries one station; when there are several, the first message also gives the whole route, a line each. When they ask for the whole thing at once, give all stations, each under its own heading. A question that needs one station gets one answer and no route.

Understood means they can work out any number on the screen by hand, on the small example, and can say why the step is there.

## Example

A program compares each cell of a picture with its neighbors, as `A + B - 2C`. The same step, explained twice.

**Did not land**, as the third of five steps in one message:

> 左右凸出程度 = 2×我 - 左邻居 - 右邻居。它和"变化的变化"有什么关系？(右 - 我) - (我 - 左) = 左 + 右 - 2×我，正好是凸出程度加个负号，它们是同一件事。

There were two names for one thing, a proof that two formulas agree, and not a word on the purpose. The next question was what it is good for.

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
