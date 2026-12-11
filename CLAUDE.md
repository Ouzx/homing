# homing

One page: write a letter, watch its pigeon cross the map, read it when it lands. The API is loft's, behind `/api`.

- `bun run fix`, then `bun run lint`, `bun run test` and `bun run build`: what CI runs.
- Grouped by feature under `src/`; the styles are plain CSS files beside what they style.
- Anything that moves sits in `@media (prefers-reduced-motion: no-preference)`. A test checks.
- The flows under docs/ are tree docs: read the ones that name a file before changing it, write them through treefy's verbs in the same change, and run `treefy review` before committing.
