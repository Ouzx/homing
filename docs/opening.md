# Open a letter

```tree
Legend: ① must read
Open a letter: its words, once its pigeon has landed
├── 1. ① What a reader may see before landing ... never the words
└── 2. Ask for the words → http#"GET /letters/{id}"
    └── Too early (http#425) → the loft's own sentence
```

## What a reader may see before landing

`src/loft/queries.ts#mayRead` decides whether we ask at all. The loft refuses too, but we don't lean on that.

## Ask for the words

`src/loft/queries.ts#letterQuery` asks once, and what comes back is a `src/loft/schemas.ts#Letter`: words don't change on their way.
