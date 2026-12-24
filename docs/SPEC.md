# Ogygia: voyages to the ancient world

> Named after the far-off island where Calypso, "the concealer", keeps Odysseus.
> Plutarch later placed it out in the ocean, on the way to a great unknown mainland.
> Kepler translated that essay, and it was published in the same 1634 volume as his Somnium.

## Goal
Make people *want to know more* about the ancient world. You sail a living globe,
drop into real landscapes, walk up to the stones, and leave with a question you
did not have before.

The test of success is not "did they learn the right answer" but "did they stop,
stare, and go and look something up".

## Stance: explore, then weigh
We lean towards the bold ideas, because they are where the wonder is. We do not
wander off from reality while doing it. Three rules make both possible:

1. **Wonder first.** Every place opens with the thing that makes you stop, then a
   real question. Bold ideas (Graham Hancock, Luke Reagan, Robert Schoch, Robert
   Bauval and others) are given at full strength, as their authors would argue
   them, and named to their authors. No sneering, no scare quotes.
2. **Every claim wears a label.** No unlabelled claims, in either direction:

   | Label | Means |
   |---|---|
   | Measured | Somebody measured or dated it, and you could check |
   | Widely accepted | Most specialists agree; the evidence is strong but indirect |
   | Debated | Specialists disagree, or the evidence is thin |
   | Speculative | Not ruled out, not shown. Follow it and see |
   | Evidence against | A lovely idea that the evidence we have speaks against |

   Mainstream ideas get "debated" or "speculative" too, when that is what they are.
3. **Say what would settle it.** Each mystery ends with the find or test that
   would change minds. That turns an argument into a treasure hunt.

And one line we hold: people built these things. Wondering *how* and *when*, or
who taught whom, is fair game. Suggesting that their descendants' ancestors could
not have done it is not: where an idea has that history, we say so.

## What you do here
- **The globe.** Real relief and real sea floor. One slider runs from 20,000 BC to
  today: ice sheets shrink, the sea climbs 120 m over real drowned coasts, and
  places light up as they are built. Pick a light to go there.
- **Places.** Explorable 3D sites on real terrain (measured heights, satellite
  colour) with reconstructed monuments. Guided stops you can leave at any moment to
  look around. Change the hour, the season and the *epoch*: the stars are real and
  they precess.
- **Threads.** Patterns that cross oceans: the same clamps, the same serpents, the
  same flood. Drawn as arcs over the globe, with the case for contact, for shared
  descent, and for people simply thinking alike.
- **Workshops.** Toys that let you test a wonder yourself. Draw a great circle
  through ancient sites and see how lucky you need to be. Hunt for pi in a pyramid,
  then in a garden shed. Drag a 100-tonne block.
- **Logbook.** Where you have been, and your own hunches. Kept only in your browser.

## Acceptance criteria
### The first questions
| # | Question asked | Where it is answered |
|---|---|---|
| Q1 | Machu Picchu: why are larger, more perfect stones under smaller ones? | place `machu-picchu`, workshop on the wall |
| Q2 | What similarities are there between civilisations so far apart? | threads |
| Q3 | What amazing coincidences are there, especially between civilisations? | threads and workshops |
| Q4 | What shows advanced understanding of the Earth, the cosmos, and everything between? | the sky in each place, thread `sky-watchers`, precession workshop |

### Every place
- id, deep link (`#/place/<id>/<stop>`), at least 4 stops, at least 6 labelled claims,
  at least 2 of them speculative or debated, a "what would settle it", and sources.
- At least one thing to play with that changes the scene.
- Real position and terrain. Reconstructed parts are labelled as reconstructed.
- Unit tests of any maths in it, and a browser test that it loads and its toy works.

### Every thread
- At least 3 places, at least one claim for each of contact, inheritance and
  coincidence, and sources.

## Principles
1. **Real where it can be.** Heights from the Copernicus DEM, colour from
   Sentinel-2, sea floor from ETOPO1, stars from the HYG catalogue. Sizes of
   monuments from surveys. Anything we made up says so.
2. **Scales to the hardware.** Phones and weak laptops first get smooth, then rich.
   Quality steps down by itself.
3. **Private and offline.** No runtime network calls beyond the site's own files.
   The logbook never leaves the browser.
4. **Everyone aboard.** Keyboard, screen reader, reduced motion, touch.

## Architecture
Vite, TypeScript, three.js. Static files with relative paths, so any host will do.

| Folder | Holds | May import |
|---|---|---|
| `src/core` | Pure maths: sky, precession, sea level, stones, chance. No three.js, no DOM | nothing |
| `src/content` | Words and facts: places, threads, claims, sources. Plain data | `core` types |
| `src/engine` | Renderer, sky, terrain, stone materials, masonry, quality | `core`, three |
| `src/globe` | The Earth, its lights and arcs | `engine`, `core`, `content` |
| `src/places` | One file (or folder) per place that builds its 3D scene | `engine`, `core` |
| `src/workshops` | One file per workshop | all but `places` |
| `src/ui` | Panels, controls, routing, logbook | `content`, `core` |

Places, threads and workshops register themselves by being in the folder
(`import.meta.glob`), so adding one touches no shared file.

**Place coordinates**: metres from the site's origin. x is east, y is up, z is south.

**Time**: a place has an hour, a day of the year and a year (astronomical, so 0 is
1 BC). Sun and star positions follow from those three and the latitude.

## Testing
- `tests/`: core maths against published values; content rules above, enforced for
  every entry; geometry generators for closed meshes and size limits.
- `e2e/`: every place, thread and workshop opens in a real browser without errors,
  its toy changes the picture, and the pages pass an axe check.
