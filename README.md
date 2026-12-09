# homing

**A sample project made for the demos of [treefy](https://github.com/Ouzx/treefy). Its history and its pull requests are part of the sample.**

Write a letter, and a pigeon takes it across the map as fast as a pigeon flies. Lisbon to Oslo is about two days. Nobody reads the words before it lands.

## Run it

homing is the desk and the map. The pigeons live in [loft](https://github.com/Ouzx/loft), so start that first, on port 8149. In a hurry, let its time run faster:

```bash
LOFT_SPEED=3600 go run .   # in loft: an hour is a second
```

Then, here:

```bash
bun install
bun run dev                # http://localhost:5173
```

The same commands CI runs: `bun run lint`, `bun run test`, `bun run build`.

TypeScript, React, TanStack Query, Zod and d3-geo. The map comes from [world-atlas](https://github.com/topojson/world-atlas), the styles are plain CSS, and the browser loads nothing from anywhere else.

MIT. Pigeons not included.
