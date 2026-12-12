// Draws the pictures of the README with the mod's own code.
// node --experimental-strip-types --import ./scripts/resolve.mjs scripts/pictures.ts
import { writeFileSync } from 'node:fs'

import { CORAL, GREEN, levelColor, ring } from '../hooks/gauges'
import { SCENES, TASKS } from '../hooks/scenes'
import type { Task } from '../hooks/scenes'
import { draw, HEIGHT, WIDTH } from '../hooks/stage'
import type { Scene } from '../hooks/stage'
import { HATS, lookOf, SKIES } from '../hooks/wardrobe'

type Theme = Record<'page' | 'band' | 'box' | 'text' | 'dim' | 'line', string>

const THEMES: Record<'light' | 'dark', Theme> = {
  light: { page: '#FFFFFF', band: '#F7F6F2', box: '#FFFFFF', text: '#1F1E1B', dim: '#73716A', line: '#DEDCD4' },
  dark: { page: '#1F1E1C', band: '#282724', box: '#30302C', text: '#F3F1EA', dim: '#A5A298', line: '#3D3B36' },
}
const FONT =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Helvetica,Arial,sans-serif"
const TRACK = 'rgba(140,140,140,.24)'

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;')

/** One picture: every film is written once, whatever the number of scenes. */
class Picture {
  readonly #films = new Set<string>()
  readonly #parts: string[] = []
  readonly theme: Theme

  constructor(theme: Theme) {
    this.theme = theme
  }

  add(...parts: string[]) {
    this.#parts.push(...parts)
  }

  scene(scene: Scene, x: number, y: number, scale: number, hat?: string, sky?: string) {
    const { css, drawing } = draw(scene, lookOf(hat, sky))
    css
      .split(/(?=@keyframes)/)
      .filter(Boolean)
      .forEach(film => this.#films.add(film))

    return `<svg x="${x}" y="${y}" width="${WIDTH * scale}" height="${HEIGHT * scale}" viewBox="0 0 ${WIDTH} ${HEIGHT}" shape-rendering="crispEdges">${drawing}</svg>`
  }

  text(
    text: string,
    x: number,
    y: number,
    { size = 14, weight = 400, color = this.theme.text, anchor = 'start' } = {},
  ) {
    return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${escape(text)}</text>`
  }

  film(css: string) {
    this.#films.add(css)
  }

  save(name: string, width: number, height: number, alt: string) {
    writeFileSync(
      new URL(`../docs/${name}.svg`, import.meta.url),
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="${FONT}" role="img" aria-label="${escape(alt)}"><style>${[...this.#films].join('')}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${this.#parts.join('')}</svg>\n`,
    )
  }
}

const named = (task: Task, name: string): Scene => {
  const found = SCENES[task].find(({ en }) => en === name)

  if (found === undefined) {
    throw new Error(`No scene "${name}" for ${task}`)
  }

  return found
}

// ---------------------------------------------------------------------------
// A whole task, sped up, in the bar as it stands in the app.

type Moment = {
  scene: Scene
  title: string
  facts: string
  step?: number
  hat?: string
  sky?: string
}

const STEPS = 5
const STORY: Moment[] = [
  { scene: named('think', 'Sips a strong coffee'), title: 'Claude sips a strong coffee', facts: '1 min' },
  { scene: named('list', 'Ticks off a checklist'), title: 'List the broken links', facts: '1 min  ·  2 commands', step: 1, hat: 'graduate' },
  { scene: named('search', 'Sweeps with a metal detector'), title: 'Find where they come from', facts: '3 min  ·  4 commands  ·  6 reads', step: 2, hat: 'straw', sky: 'hills' },
  { scene: named('fix', 'Tightens a bolt'), title: 'Fix the menu', facts: '6 min  ·  3 files changed  ·  5 commands', step: 3, hat: 'hardhat' },
  { scene: named('test', 'Waits for the green light'), title: 'Test on a small screen', facts: '9 min  ·  4 files changed  ·  9 commands', step: 4, sky: 'city' },
  { scene: named('ship', 'Sends off a cargo ship'), title: 'Publish the site', facts: '11 min  ·  4 files changed  ·  11 commands', step: 5, hat: 'cap' },
  { scene: named('done', 'Lifts the cup'), title: 'All done!', facts: '4 files changed  ·  11 commands  ·  8 reads', hat: 'party', sky: 'comets' },
]

function bar(theme: Theme, name: string) {
  const picture = new Picture(theme)
  const [width, height] = [760, 168]
  const each = 4
  const total = each * STORY.length
  const button = (label: string, x: number, w: number) =>
    `<rect x="${x}" y="10.5" width="${w}" height="31" rx="8" fill="none" stroke="${theme.line}"/>${picture.text(label, x + w / 2, 31, { anchor: 'middle' })}`
  const gauge = (label: string, value: number, x: number) =>
    `<svg x="${x}" y="19" width="14" height="14">${ring(value / 100, levelColor(value))}</svg>` +
    `<text x="${x + 22}" y="31" font-size="14" fill="${theme.text}">${label} <tspan font-weight="500">${value}%</tspan></text>`

  picture.add(
    `<rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="14" fill="${theme.band}" stroke="${theme.line}"/>`,
    `<path d="M1 116h${width - 2}v37.5a14 14 0 0 1-14 14h-${width - 30}a14 14 0 0 1-14-14z" fill="${theme.box}"/>`,
    `<path d="M1 115.5h${width - 2}" stroke="${theme.line}"/>`,
    picture.text('Describe a task or ask a question', 16, 146, { color: theme.dim }),
    gauge('Context', 42, 14),
    gauge('5\u00a0h', 24, 146),
    gauge('7\u00a0d', 61, 242),
    picture.text('cache warm 47\u00a0min', 338, 31, { color: theme.dim }),
    button('Refine', 636, 68),
    button('▾', 712, 34),
    picture.text('Dashboard ↗', width - 14, 103, { color: theme.dim, anchor: 'end' }),
  )

  STORY.forEach((moment, i) => {
    const from = (i / STORY.length) * 100
    const to = ((i + 1) / STORY.length) * 100
    picture.film(
      `@keyframes s${i}{0%{opacity:${i === 0 ? 1 : 0}}${i === 0 ? '' : `${from.toFixed(2)}%{opacity:1}`}${i === STORY.length - 1 ? '' : `${to.toFixed(2)}%{opacity:0}`}}.s${i}{opacity:${i === 3 ? 1 : 0};animation:s${i} ${total}s steps(1,end) infinite}`,
    )
    const left = 102
    const full = width - 14 - left
    const isWorking = i < STORY.length - 1
    const pitch = full / STEPS
    const line =
      moment.step === undefined
        ? isWorking
          ? `<rect x="${left}" y="80" width="${full}" height="4" rx="2" fill="${TRACK}"/><rect x="${left}" y="80" width="${full * 0.35}" height="4" rx="2" fill="${CORAL}"><animate attributeName="x" values="${left};${left + full * 0.65};${left}" dur="3s" repeatCount="indefinite"/></rect>`
          : ''
        : Array.from({ length: STEPS }, (_, n) => {
            const x = left + n * pitch
            const w = pitch - (n === STEPS - 1 ? 0 : 8)
            const isDone = n + 1 < moment.step!
            const isNow = n + 1 === moment.step

            return (
              `<rect x="${x}" y="80" width="${w}" height="4" rx="2" fill="${isDone ? CORAL : TRACK}"/>` +
              (isNow
                ? `<rect x="${x}" y="80" width="${w * 0.45}" height="4" rx="2" fill="${CORAL}"><animate attributeName="x" values="${x};${x + w * 0.55};${x}" dur="2s" repeatCount="indefinite"/></rect>`
                : '')
            )
          }).join('')
    const aside =
      moment.step === undefined
        ? isWorking
          ? ''
          : `<rect x="${width - 14 - 206}" y="52.5" width="206" height="21" rx="10" fill="none" stroke="${GREEN}"/>${picture.text('1.7M tokens served from cache', width - 14 - 103, 67, { size: 12, color: GREEN, anchor: 'middle' })}`
        : picture.text(`${moment.step} of ${STEPS}`, width - 14, 68, { color: theme.dim, anchor: 'end' })

    picture.add(
      `<g class="s${i}">${picture.scene(moment.scene, 14, 82, 2, moment.hat, moment.sky)}${picture.text(moment.title, left, 68, { weight: 600 })}${aside}${line}${picture.text(moment.facts, left, 103, { color: theme.dim })}</g>`,
    )
  })
  picture.save(
    `bar-${name}`,
    width,
    height,
    'The bar above the message box: a tiny character lists, searches, fixes, tests and publishes as the plan goes on',
  )
}

// ---------------------------------------------------------------------------
// Grids of scenes.

type Cell = { scene: Scene; label: string; hat?: string; sky?: string }

function grid(
  theme: Theme,
  name: string,
  alt: string,
  cells: Cell[],
  columns: number,
  scale: number,
) {
  const picture = new Picture(theme)
  const gap = 8
  const pad = 8
  const w = WIDTH * scale + pad * 2
  const h = HEIGHT * scale + pad + 26

  cells.forEach(({ scene, label, hat, sky }, i) => {
    const x = (i % columns) * (w + gap)
    const y = Math.floor(i / columns) * (h + gap)
    picture.add(
      `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="8" fill="${theme.band}" stroke="${theme.line}"/>`,
      picture.scene(scene, x + pad, y + pad, scale, hat, sky),
      `<path d="M${x + pad} ${y + pad + HEIGHT * scale + 0.5}h${WIDTH * scale}" stroke="${theme.line}"/>`,
      picture.text(label, x + pad, y + h - 8, { size: 12, color: theme.dim }),
    )
  })
  picture.save(
    name,
    columns * (w + gap) - gap,
    Math.ceil(cells.length / columns) * (h + gap) - gap,
    alt,
  )
}

const LABELS: Partial<Record<Task, string>> = {
  web: 'look it up online',
  run: 'run a command',
  data: 'handle data',
  phone: 'try it on a phone',
  idle: 'wait for you',
  done: 'finish',
  refine: 'refine your prompt',
  asleep: 'take a nap',
  cold: 'cold cache',
  full: 'full context',
}
// The most telling scene of each task, when it isn't the first one.
const FACES: Partial<Record<Task, string>> = {
  list: 'Ticks off a checklist',
  fix: 'Repairs a car',
  test: 'Crash-tests a car',
  install: 'Unpacks a box',
  ship: 'Sends off a cargo ship',
  save: 'Locks it in the safe',
  clean: 'Takes a bubble bath',
  sort: 'Sorts marbles by colour',
  move: 'Loads the moving van',
  download: 'Draws water from the well',
  send: 'Posts a letter',
  design: 'Mixes its colours',
  secure: 'Stands guard',
  connect: 'Calls through tin cans',
  data: 'Feeds the machine',
  wait: 'Waits for the bus',
  delegate: 'Conducts the orchestra',
  explain: 'Gives a talk',
  merge: 'Brings two magnets together',
  settings: 'Slides the faders',
  undo: 'Rewinds the film',
}

// ---------------------------------------------------------------------------
// The banner: one task after the other, next to the name.

const ACTS: { label: string; scene: Scene; hat?: string }[] = [
  { label: 'list', scene: named('list', 'Ticks off a checklist'), hat: 'graduate' },
  { label: 'search', scene: named('search', 'Sweeps with a metal detector'), hat: 'straw' },
  { label: 'fix', scene: named('fix', 'Repairs a car'), hat: 'cap' },
  { label: 'build', scene: named('build', 'Forges at the anvil'), hat: 'viking' },
  { label: 'test', scene: named('test', 'Waits for the green light'), hat: 'hardhat' },
  { label: 'ship', scene: named('ship', 'Sends off a cargo ship'), hat: 'beanie' },
]

function banner(theme: Theme, name: string) {
  const picture = new Picture(theme)
  const scale = 12
  const [x, ground] = [148, 338]
  const total = ACTS.length * 3

  picture.add(
    `<rect width="1600" height="480" rx="56" fill="${name === 'dark' ? '#0B0B0C' : theme.band}"/>`,
    `<path d="M${x} ${ground + 1}h${WIDTH * scale}" stroke="${theme.line}" stroke-width="2"/>`,
    picture.text('Compagnon', 664, 226, { size: 116, weight: 600 }),
    picture.text('Claude Code at work, acted out in pixels.', 670, 296, { size: 38, weight: 600 }),
    picture.text('More than 80,000 animations that follow the task.', 670, 346, { size: 26, color: theme.dim }),
  )
  ACTS.forEach(({ label, scene, hat }, i) => {
    const at = (n: number) => `${((n / ACTS.length) * 100).toFixed(2)}%`
    picture.film(
      `@keyframes a${i}{0%{opacity:${i === 0 ? 1 : 0}}${i === 0 ? '' : `${at(i)}{opacity:1}`}${i === ACTS.length - 1 ? '' : `${at(i + 1)}{opacity:0}`}}.a${i}{opacity:${i === 2 ? 1 : 0};animation:a${i} ${total}s steps(1,end) infinite}`,
    )
    picture.add(
      `<g class="a${i}">${picture.scene(scene, x, ground - HEIGHT * scale, scale, hat)}${picture.text(label, x, ground + 42, { size: 26, color: theme.dim })}</g>`,
    )
  })
  picture.save(
    `banner-${name}`,
    1600,
    480,
    'Compagnon: Claude Code at work, acted out in pixels',
  )
}

for (const [name, theme] of Object.entries(THEMES)) {
  bar(theme, name)
  banner(theme, name)
  grid(
    theme,
    `tasks-${name}`,
    'One scene for each thing Claude does: list, read, write, fix, search, test, build and so on',
    TASKS.map(task => ({
      scene: FACES[task] === undefined ? SCENES[task][0]! : named(task, FACES[task]),
      label: LABELS[task] ?? task,
    })),
    6,
    3,
  )
  const hats = Object.entries(HATS)
  const skies = Object.entries(SKIES)
  grid(
    theme,
    `wardrobe-${name}`,
    'The same scene in twelve different outfits and settings',
    skies.slice(0, 12).map(([sky], i) => {
      const [hat, words] = hats[(i * 7 + 3) % hats.length]!

      return {
        scene: named('fix', 'Tightens a bolt'),
        label: `${words.en.replace(/^a /, '')}, ${sky}`,
        hat,
        sky,
      }
    }),
    4,
    5,
  )
}

// The icon: the character alone. icon.png is this drawing, as pixels.
const icon = draw({ en: '', fr: '', hat: 'propeller', x: 0, y: 0 })
writeFileSync(
  new URL('../docs/icon.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 24 24" shape-rendering="crispEdges"><style>*{animation:none!important}.lid-b{opacity:0}</style><rect width="24" height="24" fill="#282724"/><g transform="translate(4 9)">${icon.drawing}</g></svg>\n`,
)
