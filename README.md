# homing

**A sample project made for the demos of [treefy](https://github.com/Ouzx/treefy). Its history and its pull requests are part of the sample.**

Write a letter, and a pigeon takes it across the map as fast as a pigeon flies. It sleeps when it gets dark, so Lisbon to Oslo in December is four or five days. Nobody reads the words before it lands.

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

## Find your way

| Folder         | What's in it                                                   |
| -------------- | -------------------------------------------------------------- |
| `docs/`        | The flows, as trees. Start at [`docs/index.md`](docs/index.md) |
| `src/desk/`    | The sheet you write on                                         |
| `src/map/`     | The world, the route and the pigeon                            |
| `src/letters/` | The envelopes, the list, and the open letter                   |
| `src/loft/`    | What we ask the loft, and what we believe of its answers       |

TypeScript, React, TanStack Query, Zod and d3-geo. The map comes from [world-atlas](https://github.com/topojson/world-atlas), the styles are plain CSS, and the browser loads nothing from anywhere else.

MIT. Pigeons not included.
