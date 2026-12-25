# Progress
Working notes so a fresh context can pick up. Newest state first.

## How to work here
- Read `docs/SPEC.md`, then `docs/BUILDING.md`. The user said: go wild until told to stop. Do not stop to ask.
- Every code commit needs a `prompts/` entry (`scripts/commit.sh` writes it). Never edit old entries. Do not write model names in the repository.
- Subagents work in git worktrees, one place each, and are merged into the working branch, which goes to `main` by pull request. The owner does not review: merge your own pull request once the type check, `npx vitest run` and `npx playwright test --trace off` all pass on its head commit.
- `.github/workflows/publish-gh-pages.yml` publishes every push to `main`. Workflow files cannot be pushed from a cloud session: ask the owner to change them.

## Done
- Engine: sky with precession, real ground, stone and earth shaders, masonry, camera, quality tiers.
- Globe with deep-time slider. Panels, claims, logbook, pages, sound, tests.
- Places: Giza, Machu Picchu, Göbekli Tepe, Stonehenge, Sacsayhuamán, Rapa Nui, Nazca, Puma Punku, Angkor, Baalbek, Teotihuacan, Newgrange, Gunung Padang, Chichén Itzá, Derinkuyu, Nan Madol, Serpent Mound, Yonaguni, Ħal Saflieni.
- Eleven threads, 56 landfalls, and three workshops: great circles, number hunting, precession.

## Next
- Under way: photographs of every place (85 picked, more to look through).
- Places: Amazon earthworks, Kailasa at Ellora, Karahan Tepe, Chankillo.
- Workshops: moving a stone, sound.
