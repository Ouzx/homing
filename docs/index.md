# homing

```tree
homing: write a letter, and its pigeon crosses the map as fast as a pigeon flies
├── 1. Write a letter and send it → [[docs/writing]]
├── 2. Follow its pigeon → [[docs/following]]
├── 3. Open it once it has landed → [[docs/opening]]
└── The map under it all → [[docs/map]]
```

The browser talks to homing alone; homing asks the loft, behind `/api` (`vite.config.ts`). The page itself is `index.html`, and `src/App.tsx#App` lays the parts out on it.
