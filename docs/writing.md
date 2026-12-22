# Write a letter

```tree
Write a letter: from a blank sheet to a pigeon on its way
├── 1. Fill in the sheet ... a name and a city at each end, and the words
├── 2. See how far it is ... once both cities are picked
│   ├── The map turns to the way it would go ← see [[docs/map]]
│   └── Hours on the wing ... from the loft's fastest pigeon to its slowest
├── 3. Send it → http#"POST /letters"
│   ├── Sent → the sheet folds in three and slips into its envelope
│   └── Refused → the loft's own sentence, and the words stay on the sheet
└── 4. Remember it ......... its id, in this browser alone
    └── A list we can't read → start a new one
```

## Fill in the sheet

The form is `src/desk/Desk.tsx#Desk`, one `src/desk/Desk.tsx#End` for each end. The browser checks that nothing is left empty and that the words fit, and the city at the other end can't be picked.

## See how far it is

The two places come from the loft's list, `src/loft/queries.ts#citiesQuery`; `src/App.tsx#routeOf` puts them together, and `src/map/route.ts#kmBetween` measures along the great circle.

## Hours on the wing

We don't know which pigeon will take it, so `src/desk/flyingTime.ts#flyingTime` gives both ends of what `src/loft/queries.ts#pigeonsQuery` tells.

## Send it

`src/loft/queries.ts#sendLetter` posts the draft and gets a flight back.

## Sent

`src/App.tsx#App` puts the new flight on the desk, and keeps the sender for the next letter. The fold is `src/letters/OpenLetter.tsx#Folding`: all of it is in the stylesheet, so someone who asked for less motion never sees it.

## Remember it

`src/letters/useKept.ts#useKept` keeps ids in `localStorage`, newest first. The loft keeps everything else, so a letter can be forgotten here and still arrive.

## A list we can't read

Another page on the same address may have written there: `src/letters/useKept.ts#read` never lets that break the desk.
