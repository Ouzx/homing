# Follow a pigeon

```tree
Follow a pigeon: ask the loft where it is, until it has landed
├── 1. Ask the loft → src/loft/ask.ts#ask
│   ├── It refuses → its own sentence, shown as it is #`if (answer && refusal.success)`
│   ├── It says nothing → "Nobody answers at the loft." #`throw new LoftError(0`
│   └── It answers in another shape → an error, never a guess #`return shape.parse(body)`
├── 2. How long until we look again → src/loft/queries.ts#nextLook
│   ├── The loft doesn't know the letter (http#404) → never #`if (error instanceof LoftError`
│   ├── The loft is silent → in 10 seconds #`if (error) return`
│   ├── state#landed → never #`if (flight?.state === "landed")`
│   ├── state#roosting → in 10 seconds, as it isn't going anywhere #`if (flight?.state === "roosting")`
│   └── state#flying → in 2 seconds #`return 2_000`
├── 3. Say where it is → src/letters/whereabouts.ts#whereabouts
│   ├── state#landed → "Landed in Oslo" #`if (flight.state === "landed")`
│   ├── state#roosting → "Asleep", and where #`if (flight.state === "roosting")`
│   │   └── Told by the nearest city → src/letters/sleepingPlace.ts#sleepingPlace
│   │       ├── No cities yet → "somewhere quiet" #`if (!nearest)`
│   │       ├── Within 30 km of its middle → "in Paris" #`if (away < IN_TOWN)`
│   │       └── Further out → "291 km from Paris" #`${km(away)} from`
│   ├── Hardly gone → "Stretching its wings in Lisbon" #`if (flight.flownKm < 1)`
│   ├── Under 50 km left → "Oslo is in sight" #`if (left < 50)`
│   └── Else → "1,369 km to go" #`${km(left)} to go`
├── 4. List every letter sent from here
│   └── The loft doesn't know it → its sentence, and a way to take it off the list
└── 5. Say when it flies on ... under where it sleeps
```

What the loft sends is checked against `src/loft/schemas.ts#Flight` first, and what we don't name there is dropped. Time is the loft's: it may run faster than ours, so no wait here is worked out from a time it gives.

## How long until we look again

`src/loft/queries.ts#flightQuery` asks it after every answer. The pigeon glides for as long as we wait, so it never jumps ← see [[docs/map]].

## state#roosting

It comes with its roost, where it is and until when: `src/loft/schemas.ts#Flight` takes no sleeper without one. We don't wait for dawn itself, as the loft's time may run faster than ours.

## List every letter sent from here

`src/letters/Letters.tsx#Letters`, one `src/loft/queries.ts#flightQuery` for each id kept in this browser.

## Say when it flies on

`src/letters/OpenLetter.tsx#OpenLetter` shows the end of its roost, by the reader's own clock and calendar.
