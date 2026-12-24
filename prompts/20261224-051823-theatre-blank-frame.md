---
session: "8d977b67"
timestamp: "2026-12-24T05:18:23Z"
sequence: 32
---

[Continuation of session — see sequence 1 for full chain]

## Assistant

## Key decisions

**One shared engine fix**: on a slow machine the theatre lowers its resolution. It did so after drawing, and a resize wipes the canvas, so that frame showed blank. We read the pixels on that frame: empty before, a picture after. The same lines now run before the draw. Nothing else in the engine changed.
