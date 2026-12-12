<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/bar-dark.svg">
  <img src="docs/bar-light.svg" width="760" alt="The bar above the message box: a tiny character lists, searches, fixes, tests and publishes as the plan goes on">
</picture>

# Compagnon

**A tiny companion above your message. It acts out what Claude Code is doing, in more than 80,000 pixel animations.**

[![License: MIT](https://img.shields.io/badge/license-MIT-D97757)](LICENSE)
![Version 1.0.0](https://img.shields.io/badge/version-1.0.0-D97757)
![For Claude Code](https://img.shields.io/badge/for-Claude_Code-282724)
![English and French](https://img.shields.io/badge/speaks-English_%C2%B7_Fran%C3%A7ais-282724)

</div>

Claude lists your files? It ticks off a checklist. Claude fixes a bug? It gets under the car. Claude deploys? The cargo ship leaves the harbor. And when you come back an hour later, it's asleep.

Around it, the few numbers worth a glance: how far the task is, how full the conversation is, how much of your plan is left.

## It plays what Claude does

Compagnon reads the tool Claude uses, the words that describe the command and the current step of the plan, in English and in French. That gives 41 moments, each with its own scenes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/tasks-dark.svg">
  <img src="docs/tasks-light.svg" alt="One scene for each thing Claude does: list, read, write, fix, search, test, build and so on">
</picture>

## 83,071 animations, counted

There are 241 scenes, drawn one by one. Each one can be played with 26 hats and 15 settings, or without, as long as the hat fits under the ceiling and the scene has no setting of its own.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/wardrobe-dark.svg">
  <img src="docs/wardrobe-light.svg" alt="The same scene in twelve different outfits and settings">
</picture>

Not rounded up: [a script](scripts/count.ts) draws every combination and compares them: 83,071 animations, 83,071 different drawings.

You never see a scene again before you've seen all the others of its kind. Click the character to make it do something else.

## What's in the bar

| | |
|---|---|
| **The task** | The current step of Claude's plan, one piece of line per step, the time it's taking |
| **Context** | How full the conversation is. Amber at 70%, red at 85%, with a button to compact it |
| **Plan** | Your 5-hour and weekly limits, if your plan has them |
| **Cache** | How long it stays warm. Once it's cold, your next message makes Claude read everything again, and weighs more on your plan |
| **The session** | Files changed, commands, reads, searches, tokens served from the cache |
| **Refine** | Turns a rough or dictated draft into a clear message |

Too tall for you? The **▾** button folds it into a single line, and it remembers. In a narrow window, it folds on its own.

### Refine

Dictate your message as it comes, then click **Refine**. Compagnon rewrites it in your language and puts it back in the message box. You read it, you send it. **Go back** returns your own words, **Shorter** and **More detail** try again from the original.

It never sends anything in your place, and never replaces a message you've changed in the meantime.

### The dashboard

Type `/compagnon`, or click **Dashboard**: what fills your context, when your limits reset, what your last messages weighed, why the cache was lost, and how many scenes you've met.

## Install

In a terminal, inside Claude Code:

```
/plugin install compagnon --marketplace ruben4reall/compagnon
```

Or straight from your shell:

```bash
claude plugin install compagnon --marketplace ruben4reall/compagnon
```

Keep the **user** scope, and Compagnon shows up in every conversation, in the terminal and in the Code tab of the desktop app alike.

In the desktop app, you can also use the **+** button next to the message box: **Plugins**, **Add marketplace**, `ruben4reall/compagnon`, then add Compagnon.

> Compagnon is a *mod*, a plugin that changes Claude Code's interface. It needs a version of Claude Code that supports them. It was built on 2.1.345.

The terminal can't draw the animations: there, you get the numbers, the plan and Refine, without the character.

## Options

| Option | What it does |
|---|---|
| `language` | `auto`, `english` or `french`. Auto follows the language set in Claude Code, then your system's |
| `glossary` | Text files with the names and words Refine should spell right, separated by commas. Handy if you dictate. From a long file, only the lines that say "glossary" or "vocabulary" are read |

You'll find them in `/config`, or in `~/.claude/settings.json`:

```json
{
  "pluginConfigs": {
    "compagnon@compagnon": {
      "options": { "language": "english", "glossary": "~/notes/glossary.md" }
    }
  }
}
```

## Privacy

- **Nothing is collected.** No server, no analytics, no network request of its own.
- **Refine uses your own Claude account.** When you click it, and only then, your draft, short excerpts of your last messages and your glossary go to Claude, like any other message. It counts toward your plan.
- **What it keeps stays on your machine**: the scenes you've met, and the size of the bar.
- If your system reduces motion, the character stands still.

## Add your own scene

A scene is one line in [`hooks/scenes.ts`](hooks/scenes.ts):

```ts
{ en: 'Tightens a bolt', fr: 'Serre un boulon', eyes: 'low', arms: 'swing', hand: 'wrench', props: ['nut1|nut2 22 8'] },
```

Props are drawn in letters in [`hooks/sprites.ts`](hooks/sprites.ts), one letter per color. [CONTRIBUTING.md](CONTRIBUTING.md) explains the rest. One good scene makes up to 432 new animations.

## License

[MIT](LICENSE) for the code and the drawings. Every picture on this page is drawn by the mod's own code.

Compagnon is an independent project, not affiliated with Anthropic. Claude and its pixel character belong to Anthropic. The character was redrawn here by hand as a tribute, and everything around it is original.
