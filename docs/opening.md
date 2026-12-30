# Open a letter

```tree
Legend: ① must read
Open a letter: its words, once its pigeon has landed
├── 1. ① What a reader may see before landing ... never the words, asleep or awake
├── 2. Ask for the words → http#"GET /letters/{id}"
│   └── Too early (http#425) → the loft's own sentence
└── 3. Open the envelope
    ├── Before landing ... its front: who to, a stamp, where it was posted
    ├── After ............ the sheet comes out and unfolds, its foot still inside
    └── Less motion asked for → open at once
```

## What a reader may see before landing

`src/loft/queries.ts#mayRead` decides whether we ask at all: only for state#landed, so a state we don't know yet keeps the envelope shut as well. The loft refuses too, but we don't lean on that.

## Ask for the words

`src/loft/queries.ts#letterQuery` asks once, and what comes back is a `src/loft/schemas.ts#Letter`: words don't change on their way.

## Open the envelope

`src/letters/OpenLetter.tsx#OpenLetter` is the letter on the desk; `src/letters/Envelope.tsx#Envelope` its front, with `public/stamp.svg` on it.

## Less motion asked for

Whatever moves sits in a `no-preference` block of its stylesheet, and `src/motion.test.ts` checks every one.
