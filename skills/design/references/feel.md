# Feel

"Smooth", "light", and "responsive" are not opinions to be argued per screen. Each is carried by parameters that are set once, as tokens, and can be checked. The numbers are in [parameters.md](parameters.md); this page says how to choose among them.

## Adjectives

The owner's words go in `design.md`, each with the parameters that carry it. Start from this table.

| Feel | Carried by |
| --- | --- |
| Light | One separating device per edge; fills close to their parent; no outline at rest; travel of 8 px or less and scale no lower than 0.96 for surfaces; exits faster than entrances; no overshoot on surfaces |
| Smooth | Every step between two stages has a transition; all of them can be turned round; one family of curves; nothing jumps; no loader that flashes |
| Responsive | The press shows on pointer-down within 100 ms; states change in 150 ms or less; no animation on what is done all day; the new state shows before the server agrees |
| Calm | Neutral surroundings with color only on exceptions; nothing loops; the page behind a dialog dims and does nothing else |
| Precise | Everything on the grid; figures of equal width; one radius per class; springs without bounce |
| Playful | Overshoot only on small elements the user moved; expressive curves only on rare moments |

## Motion

Ask in this order; most candidates fall at the first question.

1. **Should it move at all?** Done a hundred times a day, or started from the keyboard: no. Tens of times: barely. Now and then: the standard token. Context menus and theme switches do not animate.
2. **What does it tell?** Where something came from, where it went, that the press arrived, that two things are one. No answer, no motion.
3. **From where?** From its trigger or its place. A thing that exists in both views moves; it is not faded out here and in there.
4. **How far and how fast?** The larger the surface, the smaller the change: full-size surfaces fade. Scaling, sliding, or blurring the whole window or the page behind a dialog is what makes people motion sick. Exits are shorter than entrances.
5. **Which curve?** Decelerate to enter and to answer; accelerate to leave for good, or decelerate if the product should feel quicker, but one of the two everywhere. Color and opacity never overshoot. Springs belong to what a hand lets go of.
6. **What if it is interrupted?** It continues from where it is. Input is never blocked until an animation ends.

Cost: animate transform and opacity, not size and position. Never `transition: all`. In Flutter keep clips, `saveLayer`, and the `Opacity` widget out of animations. Large live blur is slow everywhere.

## Weight

Heaviness comes from boundaries and contrast more than from color.

- **One device per edge.** Commonly fills for resting surfaces, a shadow for floating ones, and a hairline only where neither can separate (floating surfaces in a dark theme). All three on one edge read as a frame.
- **Controls at rest have no outline**, text fields aside. Hover changes the fill; focus adds the ring.
- **Size and ink before weight.** Small text stays regular.
- **A color budget**: the accent marks one thing per view; status colors mark exceptions.
- **Shadows**: one light, one recipe per level, low alpha.
