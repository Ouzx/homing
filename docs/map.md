# The map

```tree
The map: the world, turned to the way a letter goes
├── 1. Hold the world
│   ├── No route → all of it, but Antarctica
│   ├── A route → turned and moved so that it fills the map
│   │   └── Two cities close by → never nearer than the coastlines look good
│   └── Another route → it turns there in a second or so
│       └── Over the date line → the short way round
├── 2. Draw the route ... the great circle, the way a pigeon goes
└── 3. Fly the pigeon ... a letter at its feet
    ├── It glides from one answer of the loft to the next
    ├── state#flying → it flaps, and leans the way it goes
    ├── state#roosting → sat down, eyes shut, its head in its shoulders
    │   └── Three z's go up from it
    └── state#landed → it comes down, folds its wings and hands over the letter
```

`src/map/WorldMap.tsx#WorldMap` draws it all from `world-atlas`, which comes with the page: nothing is loaded from elsewhere.

## Hold the world

`src/map/view.ts#viewOf` works out how, for the size `src/map/useSize.ts#useSize` reads.

## Another route

`src/map/useTween.ts#useTween` goes from one view to the next with `src/map/view.ts#mixViews`. Someone who asked for less motion gets the next view at once.

## Over the date line

Tokyo to San Francisco turned the map across all of Asia and Europe before: `src/map/view.ts#mixViews` takes the difference of two longitudes, never more than half a turn.

## Draw the route

`src/map/route.ts#along`, on the same line the loft flies.

## Fly the pigeon

`src/map/Pigeon.tsx#Pigeon`, drawn by hand, facing the way it flies.

## It glides from one answer of the loft to the next

`src/map/useTween.ts#useTween` again, for as long as `src/loft/queries.ts#nextLook` waits in the air.

## state#roosting

`src/map/Sleeper.tsx#Sleeper`. That's how pigeons do it: the head goes down into the shoulders, not under a wing.

## Three z's go up from it

`src/map/Snore.tsx#Snore`, outside the bird, so that they read right when it faces west.
