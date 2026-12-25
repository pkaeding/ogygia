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
- Places: Giza, Machu Picchu, Göbekli Tepe, Stonehenge, Sacsayhuamán, Rapa Nui, Nazca, Puma Punku, Angkor, Baalbek, Teotihuacan, Newgrange, Gunung Padang, Chichén Itzá, Derinkuyu, Nan Madol, Serpent Mound, Yonaguni, Ħal Saflieni, Kuhikugu, the Kailasa, Karahan Tepe, Chankillo, the Eye of the Sahara, La Venta, the Serapeum, Mohenjo-daro, Lalibela, Abydos and the Osireion, the Longyou caves, the Barabar caves, Carnac, Dendera, Palenque.
- Twelve threads, 45 landfalls, and five workshops: great circles, number hunting, precession, moving great stones, rooms and sound.

## Next
- 228 photographs, at least one for every place.
- Places not begun: Dholavira, Ollantaytambo, Malta’s temples above ground.
