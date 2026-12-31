# How Code or a System Works

Code can be read three ways, and an explanation has to connect them: what it says, what happens when it runs, and what it is for. Most failed explanations stay with the first.

1. **Start with what it is for**: who calls it, what they want from it, and what they would have to do without it.
2. **Follow one real request** from where it enters to where its effect is seen. At each hop say who acts, what they receive, what they hand on, and the actual value at that moment. When you did not trace a hop, say so instead of filling it in.
3. **Then the parts**, only those the request passed through, each introduced when it is first needed. A part that the user will meet later gets one sentence.
4. **Then what the straight path hid**: errors, waiting, two at once, the case that forced the odd-looking line. This is usually where the design came from.

Show code in pieces of a few lines, with enough around them to see who calls it, and mark what you left out. Beside each piece, say what it does to the value in hand. Use the names in the code, with their meaning at first use.

For a large system, give the map first, five to seven parts and one sentence on what each is responsible for, then the one request. The user picks where to go deeper.

When the user asks how to read or change it themselves, end with where they would start.
