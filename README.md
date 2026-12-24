# Ogygia: voyages to the ancient world

> Named after the far-off island where Calypso, "the concealer", keeps Odysseus.
> Plutarch later placed it out in the ocean, on the way to a great unknown mainland.
> Kepler translated that essay, and it was published in the same 1634 volume as his
> [Somnium](https://github.com/pkaeding/somnium).

Sail a living globe, drop into real landscapes, walk up to the stones, and follow the
big questions wherever they lead. The boldest ideas get a full hearing. Every claim
wears a label: measured, widely accepted, debated, speculative, or evidence against.

```bash
npm install
npm run dev        # then open the address it prints
```

| Do | How |
|---|---|
| Look around, move in | Drag, scroll or pinch |
| Walk | W A S D |
| Next and previous stop | N, P |
| Hide the words | H |
| Back to the globe | Escape |
| Force a quality level | `?q=low`, `?q=medium` or `?q=high` |

## Working on it
```bash
npm test                              # maths and content rules, about a second
npm run e2e -- --trace off            # every place and toy in a real browser, several minutes
git config core.hooksPath .githooks   # once per clone: code commits need a prompt log entry
```
- [docs/SPEC.md](docs/SPEC.md): what it is for and how it is put together
- [docs/BUILDING.md](docs/BUILDING.md): how to add a place, thread or workshop
- [docs/PROGRESS.md](docs/PROGRESS.md): what is done and what is next
- [docs/CREDITS.md](docs/CREDITS.md): where the data comes from
- [prompts/](prompts): the prompts that produced the code ([method](https://jackdanger.com/promptlog/))

## Publishing
The build is a folder of plain files with relative paths, so any static host will do. For GitHub Pages:

1. `mkdir -p .github/workflows && git mv publish-gh-pages.yml .github/workflows/`, then commit and push to `main`.
2. In the repository, set **Settings > Pages > Source** to **GitHub Actions**.
