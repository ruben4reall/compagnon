// The little one and its stage: 36 pixels wide, 17 high.
// A scene describes a pose and its props; this file turns it into an animated SVG.
import { COLORS, SPRITES } from './sprites'

export const WIDTH = 36
export const HEIGHT = 17

export type Body = keyof typeof BODY | keyof typeof PATHS
export type Eyes = keyof typeof EYES
export type Arms = keyof typeof ARMS

/**
 * A prop: "sprite x y [motion] [seconds] [delay]".
 * y is "_" to stand it on the ground; "a|b" alternates two sprites.
 */
export type Prop = string

export type Scene = {
  en: string
  fr: string
  body?: Body
  eyes?: Eyes
  arms?: Arms
  legs?: 'still' | 'walk' | 'none'
  /** Where it stands: 1, 7 by default (feet on the ground, on the left). */
  x?: number
  y?: number
  tint?: keyof typeof TINTS
  hat?: string
  /** Held in the right hand: follows the arm. */
  hand?: string
  /** Worn in front: follows the body. */
  front?: readonly Prop[]
  /** Worn behind: follows the body. */
  back?: readonly Prop[]
  behind?: readonly Prop[]
  props?: readonly Prop[]
}

/** What changes from one showing of a scene to the next. */
export type Look = { hat?: string; sky?: readonly Prop[] }

const at = (x: number, y = 0, opacity?: number) =>
  `transform:translate(${x}px,${y}px)${opacity === undefined ? '' : `;opacity:${opacity}`}`
const quarter = (n: number) => `transform:rotate(${n * 90}deg)`
const opacity = (value: number) => `opacity:${value}`

/** One pose per step, from 0 to n - 1. */
const steps = (n: number, pose: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => pose(i))

type Film = readonly [seconds: number, poses: readonly string[]]

// The upper body moves, the feet stay on the ground.
const BODY = {
  breathe: [1.8, [at(0), at(0, 1)]],
  sway: [1.2, [at(-1), at(0), at(1), at(0)]],
  dance: [1, [at(-1), at(-1, 1), at(1), at(1, 1)]],
  push: [0.9, [at(0), at(1), at(2), at(1)]],
  nod: [2.4, [at(0), at(0), at(0), at(0, 1), at(0), at(0, 1)]],
  still: [1, [at(0)]],
} satisfies Record<string, Film>

// The whole character moves, feet included.
const PATHS = {
  jump: [1.1, [at(0), at(0, -3), at(0, -5), at(0, -6), at(0, -5), at(0, -3), at(0), at(0)]],
  bounce: [0.7, [at(0), at(0, -1), at(0, -2), at(0, -1)]],
  shiver: [0.2, [at(0), at(0.5)]],
  float: [2.8, [at(0), at(0, -1), at(0, -2), at(0, -1)]],
  rock: [2.4, [at(0), at(1, 1), at(2), at(1, -1)]],
  cross: [6, steps(50, i => at(i - 15))],
  zoom: [3.4, steps(50, i => at(i - 15))],
  pace: [9, [...steps(20, i => at(i)), ...steps(4, () => at(19)), ...steps(19, i => at(19 - i)), ...steps(5, () => at(0))]],
  popup: [3.2, [at(0, 12), at(0, 12), at(0, 6), at(0, -3), at(0, 0), at(0, -1), at(0, 0), at(0, 0), at(0, 0), at(0, 0), at(0, 6), at(0, 12)]],
  flip: [1.8, [at(0), `${at(0, -4)} rotate(90deg)`, `${at(0, -6)} rotate(180deg)`, `${at(0, -4)} rotate(270deg)`, at(0), at(0, -1), at(0), at(0), at(0), at(0)]],
  ski: [4, steps(44, i => at(i - 14, Math.round(i * 0.22)))],
  skate: [7, [...steps(19, i => at(i)), ...steps(19, i => at(19 - i))]],
} satisfies Record<string, Film>

// The props.
const MOTIONS: Record<string, Film> = {
  float: [2, [at(0), at(0, -1), at(0, -2), at(0, -1)]],
  drift: [2.4, [at(0), at(-1), at(-2), at(-1)]],
  shake: [0.3, [at(0), at(1)]],
  slide: [0.6, [at(0), at(1), at(2), at(1)]],
  bang: [0.9, [at(0), at(0), at(0, 2), at(0)]],
  hop: [0.9, [at(0), at(0, -3), at(0, -4), at(0, -3)]],
  rise: [2.4, steps(10, i => at(i % 4 === 1 ? 1 : 0, -i, i > 7 ? 0.35 : 1))],
  liftoff: [4, [...steps(6, i => at(i % 2, 0)), ...steps(22, i => at(0, -i))]],
  fall: [2.6, steps(20, i => at(i % 6 > 2 ? 1 : 0, i))],
  rain: [1.2, steps(8, i => at(0, i * 2, i > 6 ? 0.4 : 1))],
  drip: [1, steps(6, i => at(0, i, i > 4 ? 0.3 : 1))],
  dash: [2.8, steps(18, i => at(i, 0, i > 15 ? 0.4 : 1))],
  flee: [4, steps(60, i => at(-i))],
  come: [4, steps(60, i => at(i - 40))],
  spin: [1.2, [quarter(0), quarter(1), quarter(2), quarter(3)]],
  blink: [1, [opacity(1), opacity(0)]],
  glow: [1.6, [opacity(1), opacity(1), opacity(0.35), opacity(0)]],
  pulse: [1, [opacity(1), opacity(0.5)]],
  appear: [4, [opacity(0), opacity(0), opacity(1), opacity(1), opacity(1), opacity(1)]],
  burst: [1.8, [`${opacity(1)};transform:scale(.2)`, `${opacity(1)};transform:scale(.6)`, `${opacity(1)};transform:scale(1)`, opacity(1), opacity(0.4), opacity(0)]],
  // Four things put down one after the other, then it starts again.
  place1: [6, steps(12, i => opacity(i >= 1 ? 1 : 0))],
  place2: [6, steps(12, i => opacity(i >= 3 ? 1 : 0))],
  place3: [6, steps(12, i => opacity(i >= 5 ? 1 : 0))],
  place4: [6, steps(12, i => opacity(i >= 7 ? 1 : 0))],
  grow: [5, [...steps(6, i => `transform:scaleY(${i / 6})`), ...steps(6, () => 'transform:scaleY(1)')]],
  write: [3.6, [...steps(7, i => `transform:scaleX(${i / 7})`), ...steps(5, () => 'transform:scaleX(1)')]],
  wipe: [3.6, [...steps(4, () => 'transform:scaleX(1)'), ...steps(8, i => `transform:scaleX(${1 - i / 7})`)]],
  inflate: [4, [...steps(9, i => `transform:scale(${0.3 + i * 0.08})`), 'transform:scale(1.05)', 'transform:scale(1.05)', 'transform:scale(1)']],
  stroll: [4, [...steps(8, i => at(i)), ...steps(8, i => at(8 - i))]],
  patrol: [5, [...steps(12, i => at(i, i % 3 === 1 ? -1 : 0)), ...steps(12, i => at(12 - i, i % 3 === 1 ? -1 : 0))]],
  yoyo: [1.4, [at(0), at(0, 3), at(0, 6), at(0, 8), at(0, 6), at(0, 3)]],
  toss: [1.5, [at(0), at(2, -4), at(5, -6), at(9, -7), at(13, -5), at(16, -2), at(17, 1), at(17, 4)]],
  kick: [1.8, [at(0), at(0), at(3, -2), at(7, -3), at(11, -3), at(14, -1), at(15, 2), at(15, 4), at(15, 4)]],
  juggle: [1.2, [at(0), at(1, -4), at(4, -7), at(8, -8), at(12, -7), at(15, -4)]],
  dunk: [2, [at(0), at(0), at(2, -3), at(4, -5), at(6, -5), at(7, -3), at(8), at(8, 3), at(8, 6), at(8, 8)]],
  stretch: [1.4, steps(6, i => `transform:scaleY(${[0.1, 0.4, 0.75, 1, 0.75, 0.4][i]})`)],
  orbit: [1.6, [at(0), at(5, 2), at(10, 4), at(14, 7), at(10, 5), at(5, 3), at(0, 6), at(5, 1)]],
  sway: [1.8, [at(-1), at(0), at(1), at(0)]],
  lean: [2, [at(0), at(0.5), at(1), at(0.5)]],
  open: [4, [at(0), at(0), at(0, -3), at(1, -6), at(2, -8), at(2, -9), at(2, -9), at(0)]],
  leap: [4, steps(24, i => at(-i, i < 4 || i > 17 ? 0 : -Math.round(8 * Math.sin((Math.PI * (i - 3)) / 15))))],
  hoist: [5, [...steps(6, i => at(0, i)), ...steps(6, i => at(0, 5 - i))]],
  lower: [3.6, [...steps(6, i => at(0, i - 6)), ...steps(6, () => at(0))]],
  roll: [5, steps(40, i => at(i))],
  // One light out of three, in turn.
  phase1: [4.5, steps(3, i => opacity(i === 0 ? 1 : 0))],
  phase2: [4.5, steps(3, i => opacity(i === 1 ? 1 : 0))],
  phase3: [4.5, steps(3, i => opacity(i === 2 ? 1 : 0))],
  unroll: [5, [...steps(8, i => `transform:scaleY(${(i + 1) / 8})`), ...steps(6, () => 'transform:scaleY(1)')]],
  peek: [3, [...steps(3, i => at(0, 6 - i * 2)), ...steps(6, () => at(0)), ...steps(3, i => at(0, 2 + i * 2))]],
  plop: [2, [...steps(11, i => at(0, i)), at(0, 11), at(0, 11, 0), at(0, 11, 0)]],
  flyaway: [2.6, steps(18, i => at(i, -Math.round(i * 0.45), i > 15 ? 0.4 : 1))],
  land: [5, [...steps(15, i => at([0, 1, 2, 1][i % 4]!, i - 14)), ...steps(6, () => at(0))]],
  crash: [3.4, [...steps(12, i => at(i * 1.5 - 18)), at(0), at(-2), at(-3), ...steps(8, () => at(-3))]],
  openL: [5, steps(14, i => `transform:scaleX(${[1, 1, 0.8, 0.6, 0.4, 0.25, 0.25, 0.25, 0.25, 0.25, 0.4, 0.6, 0.8, 1][i]})`)],
  openR: [5, steps(14, i => `transform:scaleX(${[1, 1, 0.8, 0.6, 0.4, 0.25, 0.25, 0.25, 0.25, 0.25, 0.4, 0.6, 0.8, 1][i]})`)],
  joinL: [4, [at(-3), at(-2), at(-1), ...steps(6, () => at(0))]],
  joinR: [4, [at(3), at(2), at(1), ...steps(6, () => at(0))]],
  unwind: [1.2, [quarter(0), quarter(3), quarter(2), quarter(1)]],
  comet: [5, [...steps(10, i => at(-2 * i, i, i > 7 ? 0.4 : 1)), ...steps(22, () => at(0, 0, 0))]],
  faint: [1, [opacity(0.45)]],
}

const ORIGIN: Record<string, string> = {
  grow: 'bottom',
  stretch: 'top',
  unroll: 'top',
  write: 'left',
  wipe: 'left',
  openL: 'left',
  openR: 'right',
  inflate: 'bottom left',
  spin: 'center',
  unwind: 'center',
  burst: 'center',
}

// Eyes: each one takes three columns, 3 and 10 from the edge.
const EYES = {
  open: [['.K.', '.K.'], ['.K.', '.K.'], 2],
  right: [['..K', '..K'], ['..K', '..K'], 2],
  left: [['K..', 'K..'], ['K..', 'K..'], 2],
  up: [['.K.', '.K.'], ['.K.', '.K.'], 1],
  down: [['.K.', '.K.'], ['.K.', '.K.'], 3],
  low: [['..K', '..K'], ['..K', '..K'], 3],
  closed: [['KKK'], ['KKK'], 3],
  happy: [['.K.', 'K.K'], ['.K.', 'K.K'], 2],
  squint: [['K..', '.K.', 'K..'], ['..K', '.K.', '..K'], 1],
  wide: [['KK.', 'KK.', 'KK.'], ['.KK', '.KK', '.KK'], 1],
  angry: [['K..', '.K.', '.K.'], ['..K', '.K.', '.K.'], 1],
  hearts: [['R.R', 'RRR', '.R.'], ['R.R', 'RRR', '.R.'], 1],
  stars: [['.Y.', 'YWY', '.Y.'], ['.Y.', 'YWY', '.Y.'], 1],
  crossed: [['K.K', '.K.', 'K.K'], ['K.K', '.K.', 'K.K'], 1],
  wink: [['.K.', '.K.'], ['...', 'KKK'], 2],
  shades: [['KKKKKKKKKK', 'KWKK..KWKK', '.KK....KK.'], [], 2],
  reading: 'reading',
  searching: 'searching',
} as const

// Arms: the successive places of the left hand, then of the right hand.
const ARMS = {
  down: [1, [at(0)], [at(0)]],
  up: [1, [at(0, -3)], [at(0, -3)]],
  cheer: [0.5, [at(0, -3), at(0, -2)], [at(0, -2), at(0, -3)]],
  wave: [0.7, [at(0)], [at(0, -3), at(1, -2)]],
  type: [0.28, [at(0), at(0, 1)], [at(1, 1), at(1)]],
  swing: [0.9, [at(0)], [at(0, -2), at(0, -3), at(0, 1), at(0)]],
  strum: [0.3, [at(0, 1)], [at(0), at(0, 1)]],
  alternate: [1, [at(0), at(0, -3)], [at(0, -3), at(0)]],
  reach: [1, [at(0)], [at(1)]],
  raise: [1, [at(0)], [at(0, -3)]],
  juggle: [0.4, [at(0, -2), at(0)], [at(0), at(0, -2)]],
  push: [1, [at(1)], [at(1)]],
  lift: [2.2, [at(0), at(0, -2), at(0, -3), at(0, -3), at(0, -2)], [at(0), at(0, -2), at(0, -3), at(0, -3), at(0, -2)]],
  write: [0.8, [at(0)], [at(0), at(1), at(1, 1), at(0, 1)]],
  spread: [1.6, [at(0), at(-1)], [at(0), at(1)]],
} satisfies Record<string, readonly [number, readonly string[], readonly string[]]>

const TORSO = Array.from({ length: 8 }, () => 'CCCCCCCCCCCC')
const TINTS = {
  frozen: { C: '#8FB6D6', D: '#6C93B5', L: '#C6DFF1' },
  flushed: { C: '#D9553C', D: '#B23F2B', L: '#F29A83' },
} as const

const round = (value: number) => Number(value.toFixed(2))

/** Draws a sprite made of letters, joining the pixels that touch. */
function pixels(
  rows: readonly string[],
  x: number,
  y: number,
  colors: Record<string, string> = COLORS,
): string {
  // One path per color: far lighter than one square per pixel.
  const paths = new Map<string, string>()

  rows.forEach((row, j) => {
    for (const { 0: run, index } of row.matchAll(/([A-Z])\1*/gi)) {
      const letter = run[0] ?? ''
      paths.set(
        letter,
        `${paths.get(letter) ?? ''}M${round(x + index)} ${round(y + j)}h${run.length}v1h-${run.length}z`,
      )
    }
  })

  return [...paths]
    .map(([letter, path]) => `<path fill="${colors[letter]}" d="${path}"/>`)
    .join('')
}

/** Gathers the films a scene uses, each written once. */
class Reel {
  readonly #films = new Map<string, string>()

  play(
    name: string,
    [seconds, poses]: Film,
    content: string,
    { speed = seconds, delay = 0, origin = '' } = {},
  ): string {
    if (poses.length === 1) {
      return `<g style="${poses[0]}">${content}</g>`
    }

    if (!this.#films.has(name)) {
      const frames = poses
        .map((css, i) => `${round((i / poses.length) * 100)}%{${css}}`)
        .join('')
      // What shows when motion is reduced: a telling pose, not the first one.
      const still = /^(alt|lid)/.test(name)
        ? poses[0]
        : poses[Math.floor(poses.length * 0.6)]
      this.#films.set(
        name,
        `@keyframes ${name}{${frames}}.${name}{${still};animation:${name} ${seconds}s steps(1,end) infinite}`,
      )
    }

    const style = [
      speed !== seconds && `animation-duration:${speed}s`,
      delay !== 0 && `animation-delay:-${delay}s`,
      origin !== '' && `transform-box:fill-box;transform-origin:${origin}`,
    ].filter(Boolean)

    return `<g class="${name}"${style.length > 0 ? ` style="${style.join(';')}"` : ''}>${content}</g>`
  }

  get css(): string {
    return [...this.#films.values()].join('')
  }
}

export function sprite(name: string): readonly string[] {
  const rows = SPRITES.get(name)

  if (rows === undefined) {
    throw new Error(`Unknown sprite: ${name}`)
  }

  return rows
}

function prop(reel: Reel, text: Prop, ground: number): string {
  const [names = '', left = '0', top = '0', motion, seconds, delay] =
    text.split(' ')
  const [one = '', other] = names.split('|')
  const x = Number(left)
  const y = top === '_' ? ground - sprite(one).length : Number(top)
  let drawing = pixels(sprite(one), x, y)

  if (other !== undefined) {
    drawing =
      reel.play('alt-a', [0.8, [opacity(1), opacity(0)]], drawing) +
      reel.play(
        'alt-b',
        [0.8, [opacity(0), opacity(1)]],
        pixels(sprite(other), x, y),
      )
  }

  if (motion === undefined) {
    return drawing
  }

  const film = MOTIONS[motion]

  if (film === undefined) {
    throw new Error(`Unknown motion: ${motion}`)
  }

  return reel.play(`m-${motion}`, film, drawing, {
    ...(seconds !== undefined && { speed: Number(seconds) }),
    ...(delay !== undefined && { delay: Number(delay) }),
    origin: ORIGIN[motion] ?? '',
  })
}

function look(reel: Reel, eyes: Eyes, colors: Record<string, string>) {
  const pose = (name: Exclude<Eyes, 'reading' | 'searching'>) => {
    const [left, right, y] = EYES[name]

    return pixels(left, 3, y, colors) + pixels(right, 10, y, colors)
  }

  if (eyes === 'reading') {
    return reel.play('reading', [2.4, [at(0), at(1), at(2), at(0, 1), at(1, 1), at(2, 1)]], `<g transform="translate(-1 0)">${pose('down')}</g>`)
  }

  if (eyes === 'searching') {
    return reel.play('searching', [2.6, [at(-1), at(-1), at(1), at(1), at(0)]], pose('open'))
  }

  if (eyes === 'closed' || eyes === 'happy' || eyes === 'shades') {
    return pose(eyes)
  }

  // All the others blink now and then.
  return (
    reel.play('lid-a', [3.4, [...steps(15, () => opacity(1)), opacity(0)]], pose(eyes)) +
    reel.play('lid-b', [3.4, [...steps(15, () => opacity(0)), opacity(1)]], pose('closed'))
  )
}

/** Where a hat's first row goes, counted from the top of the head. */
export const hatTop = (name: string): number =>
  name === 'mask' ? 0 : name === 'headphones' ? -1 : 1 - sprite(name).length

function character(reel: Reel, scene: Scene, hat: string | undefined): string {
  const { body = 'breathe', eyes = 'open', arms = 'down', legs } = scene
  const colors = {
    ...COLORS,
    ...(scene.tint !== undefined && TINTS[scene.tint]),
  }
  const [seconds, left, right] = ARMS[arms]
  const held = scene.hand === undefined ? [] : sprite(scene.hand)
  const limb = (side: string, poses: readonly string[], drawing: string) =>
    reel.play(`${side}-${arms}`, [seconds, poses], drawing)

  const upper =
    (scene.back ?? []).map(one => prop(reel, one, 10)).join('') +
    limb('l', left, pixels(['CCC', 'CCC'], 0, 4, colors)) +
    pixels(TORSO, 2, 0, colors) +
    look(reel, eyes, colors) +
    (hat === undefined
      ? ''
      : pixels(sprite(hat), 8 - (sprite(hat)[0]?.length ?? 0) / 2, hatTop(hat))) +
    (scene.front ?? []).map(one => prop(reel, one, 10)).join('') +
    limb(
      'r',
      right,
      pixels(held, 15, 6 - held.length) + pixels(['CCC', 'CCC'], 13, 4, colors),
    )

  const leg = (x: number) => pixels(['C', 'C'], x, 8, colors)
  const lower =
    legs === 'none'
      ? ''
      : legs === 'walk'
        ? reel.play('foot-a', [0.4, [at(0), at(0, -1)]], leg(3) + leg(10)) +
          reel.play('foot-b', [0.4, [at(0, -1), at(0)]], leg(5) + leg(12))
        : leg(3) + leg(5) + leg(10) + leg(12)

  const travels = Object.hasOwn(PATHS, body)
  const film: Film = travels
    ? PATHS[body as keyof typeof PATHS]
    : BODY[body as keyof typeof BODY]
  const whole = travels
    ? reel.play(`p-${body}`, film, lower + upper, {
        origin: body === 'flip' ? 'center' : '',
      })
    : lower + reel.play(`b-${body}`, film, upper)

  return `<g transform="translate(${scene.x ?? 1} ${scene.y ?? 7})">${whole}</g>`
}

const CALM = '@media(prefers-reduced-motion:reduce){*{animation:none!important}}'

/** A scene's drawing alone, in the stage's own pixels: no <svg> around it. */
export function draw(scene: Scene, { hat, sky = [] }: Look = {}) {
  const reel = new Reel()
  const place = (list: readonly Prop[] = []) =>
    list.map(one => prop(reel, one, HEIGHT)).join('')
  const drawing =
    place(sky) +
    place(scene.behind) +
    character(reel, scene, scene.hat ?? hat) +
    place(scene.props)

  return { css: reel.css, drawing }
}

/** A scene's animated SVG, at the height wanted in screen pixels. */
export function render(scene: Scene, height: number, look?: Look): string {
  const { css, drawing } = draw(scene, look)

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${widthAt(height)}" height="${height}" shape-rendering="crispEdges">` +
    `<style>${css}${CALM}</style>${drawing}</svg>`
  )
}

export const widthAt = (height: number): number =>
  Math.round((height / HEIGHT) * WIDTH)
