# How to add things
Everything registers itself by being in its folder. No shared file needs touching.
Machu Picchu (`src/content/places/machu-picchu.ts`, `src/places/machu-picchu/index.ts`) is the worked example. Read both first.

## A place
1. **Ground.** `python3 scripts/data/place.py <id> <lat> <lon> [dry months] [year]` (needs `pip install rasterio mgrs pyproj numpy pillow`).
   Look at `near.jpg`: if it is cloudy, try other months. Then `python3 scripts/data/look.py <id> <half-width m> out.png` prints heights and draws a chart, for deciding where things go.
   The heights include treetops and buildings, so level the ground under your monument.
2. **Words.** `src/content/places/<id>.ts`, default export of type `Place` (`src/content/types.ts` explains each field).
3. **Scene.** `src/places/<id>/index.ts`, exporting `build: Build` (`src/engine/kit.ts` explains the kit).
4. **Tests.** `tests/content.test.ts` and `e2e/places.spec.ts` pick the place up by themselves. If your scene has maths of its own, put it in `src/core/<id>.ts` with a test in `tests/<id>.test.ts` that checks it against a published figure.

### Metres and directions
x is east, y is up, **z is south**. The origin is the lat and lon given. `kit.height(x, z)` is the ground. In `Stop`, `eye` and `look` heights are above the ground at their own spot.
`turn` is always degrees clockwise seen from above. A wall from `wall()` or `wallGeometry()` stands in the x-y plane from x = 0 to its width, faces south (+z), foot at y = 0.
`rotation.y` in three.js runs the other way: `rotation.y = -turn * Math.PI / 180`.
North of the tropics the Sun is in the south, so south faces are lit; south of them it is the other way round.

### Tools
| Want | Use |
|---|---|
| Land, levelled patches, terraces, painted ground | `kit.land({ core, levels, shape, paint, near, rock, gain, cover })`, once, first |
| Fitted, coursed or rough walls; houses; thatch | `src/engine/build.ts` |
| Single blocks, boulders, merging, placing | `src/engine/stones.ts` (`block`, `boulder`, `merge`, `put`, `solid`, `tint`) |
| Weathered stone | `stone({ colour, contrast, size, bump, growth, grown, streaks, beds })` in `src/engine/dress.ts`. Its geometry needs vertex colours: use `tint(g)` |
| Grass, trees, people, any repeated thing | `src/engine/scatter.ts` (`spots`, `grass`, `trees`, `people`, `many`) |
| Water | `water(y)` in `src/engine/ground.ts` |
| Terrace walls along contours | `contours()` in `src/core/height.ts` |
| Sun, stars, precession, rise bearings | `src/core/sky.ts`; `kit.sky.sunDir`, `kit.sky.showFigures(['Ori'])` |
| A glow or beam that must not be hazed | a `MeshBasicMaterial` with `userData.plain = true` |

Do not cast shadows from things that shine. Never write a colour or normal that can be NaN: one bad pixel blacks out the whole picture.

### Limits
- Under 1.5 million triangles drawn at any stop on low quality, 5 million on high (`theatre.renderer.info`). Use `InstancedMesh` for anything repeated, `lean: true` for stones seen from afar, and `quality.amount` to scale plants.
- Under 1 MB of files per place beyond the four ground files. No photographs in the scenes. Real photographs for the popups come only through `scripts/data/photos.mjs`, which keeps their credits in `docs/PHOTOS.md`. No text or data copied from elsewhere without a licence, noted in `docs/CREDITS.md`.
- Must work with `quality.calm` (no shaking or drifting camera).

### Looking at it
```bash
npx vite build --outDir /tmp/<id>-dist && npx vite preview --outDir /tmp/<id>-dist --port <yours> --strictPort --bypass-lock &
URL=http://localhost:<yours> Q=low OUT=/tmp/<id>-shots BARE=1 node scripts/shots.mjs '#/place/<id>/*'
```
Look at every stop with your own eyes, more than once. Shoot at least one stop without `BARE` to see it beside its panel. Ask: would somebody stop scrolling for this? Is the thing the words talk about in the middle of the picture, lit, and big enough? Is a person in view for scale?

## Voice
- Wonder first, in plain words. Short sentences. Speak to one curious person. Concrete numbers beat adjectives.
- Give each bold idea its strongest form, name its author, and never sneer. Then weigh it honestly in the claim's `why`.
- Label the usual story as strictly as the bold one. "Nobody knows" is a fine thing to write.
- Every claim has a real source that you found and checked, with a working https link where there is one. Never invent a source, date, size or quotation. If you could not check it, say so or leave it out.
- People built these things. Do not suggest that the local people's ancestors could not have.
- No em dashes, no "not just X but Y", no "testament", "nestled", "mind-blowing". British spelling.

## A thread
`src/content/threads/<id>.ts`, default export of type `Thread`. At least three ties, and labelled claims for each of contact, inheritance and coincidence. Set `place` on a tie when we have that place.

## A workshop
`src/workshops/<id>.ts`, default export of type `Workshop` (`src/workshops/types.ts`). Build the panel with `h()` from `src/ui/dom.ts` and `slider()` or `toy()` from `src/ui/toys.ts`. Put the maths in `src/core` with tests. Give each control a `data-toy` id, and add an `e2e/<id>.spec.ts`.

## Committing
`scripts/commit.sh <slug> "<subject>" < decisions.md` writes the prompt log entry and commits. The text is the "Key decisions": what you chose, and why, not a list of files.

## Rooms with solid walls

Out of doors the visitor floats. In a closed room, give the camera the air: `kit.rig.hollow = indoors(room.group, air)`, where `air(x, y, z)` is in the room's own metres and negative where there is air. Set it to `null` on leaving. The visitor then walks, follows steps, ducks and slides along walls. The panel explains the controls by itself. Add the room to `ROOMS` in `e2e/walk.spec.ts`, which pushes against the walls in eight directions.
