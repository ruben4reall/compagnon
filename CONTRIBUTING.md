# Contributing

New scenes, new hats, better words for a task, bug reports: all welcome. Open an issue first for anything bigger.

## Run it

Load the folder in Claude Code and it reloads as you edit:

```bash
claude --plugin-dir /path/to/compagnon
```

Check your work:

```bash
claude plugin validate .
claude plugin test .
```

Node 22.15 or later draws the pictures and counts the animations:

```bash
node --experimental-strip-types --import ./scripts/resolve.mjs scripts/pictures.ts
node --experimental-strip-types --import ./scripts/resolve.mjs scripts/count.ts
```

If the count changes, update the README and the test.

## How a scene works

The stage is 36 pixels wide and 17 high. The character stands at 1, 7 and is 16 pixels wide, so the right half is yours.

```ts
{
  en: 'Tightens a bolt',   // "Claude tightens a bolt"
  fr: 'Serre un boulon',   // the same, in French
  eyes: 'low',             // see EYES in stage.ts
  arms: 'swing',           // see ARMS
  body: 'bounce',          // see BODY and PATHS, "breathe" by default
  hand: 'wrench',          // a sprite held in the right hand
  props: ['nut1|nut2 22 8 spin 2 0.5'],
}
```

A prop reads `sprite x y [motion] [seconds] [delay]`. Write `_` for y to stand it on the ground, and `a|b` to alternate two sprites. Motions are listed in `MOTIONS`, in [`hooks/stage.ts`](hooks/stage.ts).

`props` and `behind` stand on the stage. `front` and `back` follow the body: a book in its hands, a cape on its back.

A scene with its own `behind` never gets a sky, and a scene with its own `hat` keeps it.

## Draw a sprite

In [`hooks/sprites.ts`](hooks/sprites.ts), one letter per pixel, `.` for empty. The colors are in `COLORS`. Pure black disappears in dark mode: use `S` for dark objects.

## What to keep in mind

- It has to read at a glance, at 34 pixels high.
- It has to look right on a light and on a dark background.
- It acts out the task. A wrench for fixing, not a random joke.
- Both languages, always.
