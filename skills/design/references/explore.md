# New Look

For work where nobody has decided yet what it should look like: a new area, a redesign, a theme, an effect, and for any design shown outside the product first. The other modes assume a system to conform to; here you produce the decision, then hand it to the system. Building the first idea straight into the product is how a taste of the moment becomes permanent.

## Steps

1. **Frame it.** In the owner's words, what should this do for the person using it, how often will they see it, and what must stay as it is. List the untouchables; they outlive every option.
2. **Look at the reference class.** Three to five mature products that solved the same problem, plus the platform's own guidance. Take the mechanism ("decoration lives in the background layer, controls stay plain") and not the look. Note what they left alone. Keep the sources.
3. **Prototype outside the product**, in an artifact, a page, or a mockup, at real scale, with real content, in every theme, at rest and in use. The design comes first here; a complete system does not have to exist yet. Use the product's own tokens from the first draft. When it has none, name the colors, the spacing, and the type sizes in one place and take every value from there, so that what gets chosen can be carried over. Offer two or three directions that differ in kind, or one with switches for the parts in doubt. When the question is motion, the prototype moves.
4. **Let the owner decide per element.** Verdicts come mixed ("the frost yes, the red bar no"). Record each with their words. "Too much" means the same thing, softer; it does not mean something else.
5. **Decide where it lives before you port it.** Which layer owns each part, and what removing it again would take.
6. **Port to the product's standard.** First enter the prototype's values and elements into the system, each as an existing token or component or as a new one with its reason; then write the code. Done the other way round, the design and the product drift apart from the first day. The prototype is a picture of the decision, not a first version of the code. Rebuild it from tokens and shared components, with every item of [done.md](done.md). Then render the product and compare it with the prototype side by side.
7. **Measure what it costs**: processor and graphics load with it on, with it off, and with the window out of sight. "Off" and "out of sight" should cost nothing.

## Themes and Skins

A theme can reach three depths. Use the shallowest that carries the idea.

| Depth | Changes | Through |
| --- | --- | --- |
| Palette | Colors, shadows, imagery | Token values only |
| Material | How a surface, edge, or press looks | Named slots the shared components already draw |
| Scene | Things around the interface: a backdrop, particles, an ornament | Layers the shell offers, behind content or outside hit testing |

- **The host offers slots; the theme fills them.** A slot has a purpose ("page backdrop", "panel top edge", "press feedback") and a plain default. The theme lives in its own folder and is registered in one place.
- **No screen or component asks which theme is on.** The test: delete the folder and the registration line, and the product builds and looks as it did.
- **Only slots a theme uses.** An empty extension point is a guess about the future.
- **A theme never moves layout, changes hit areas, covers content, or changes what a state means.** Data stays plain; chrome carries the decoration. What is always on the screen is the quietest part of it.
- **Its settings appear with it** and disappear with it. Each costly or moving part has a switch, takes effect at once, and follows the system's reduced-motion setting.

## Effects

- Say what an effect tells the person: depth, cause and result, continuity, season. No answer, no effect.
- One world, one set of laws: one light, one wind, one clock for everything that moves.
- What moves by itself moves slowly, at the edges, and stops when nobody is looking: window hidden, content on top, everything at rest.
- Reacting to the pointer is a promise. Make it for things people touch on purpose, not for the background.
- Simulate what the eye follows and fake the rest. Then compare it with footage of the real thing.
