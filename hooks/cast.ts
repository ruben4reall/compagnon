// Picks what plays next: never the same scene before all the others of the
// moment have played, and never in the same clothes.
import type { Show } from '../types'
import { ALL, SCENES } from './scenes'
import type { Task } from './scenes'
import type { Look, Scene } from './stage'
import { hatsFor, lookOf, skiesFor } from './wardrobe'

// The smallest casts get help from the trade next door.
const HELP: Partial<Record<Task, Task>> = {
  compute: 'measure',
  connect: 'web',
  data: 'compute',
  phone: 'test',
  settings: 'fix',
  translate: 'explain',
  undo: 'clean',
  update: 'install',
}

export function castOf(task: Task): readonly Scene[] {
  const help = HELP[task]

  return help === undefined
    ? SCENES[task]
    : [...SCENES[task], ...SCENES[help]]
}

const oneOf = <T>(list: readonly T[], chance: number): T =>
  list[Math.min(list.length - 1, Math.floor(chance * list.length))]!

export function pick(
  task: Task,
  seen: readonly string[],
  random: () => number,
  current?: Show,
): { show: Show; seen: string[] } {
  const cast = castOf(task)
  const fresh = cast.filter(({ en }) => !seen.includes(en))
  const restarts = fresh.length === 0
  const scene = oneOf(
    restarts ? cast.filter(({ en }) => en !== current?.scene) : fresh,
    random(),
  )
  const kept = restarts
    ? seen.filter(name => !cast.some(({ en }) => en === name))
    : seen
  const [, ...hats] = hatsFor(scene)
  const [, ...skies] = skiesFor(scene)
  const hat = hats.length > 0 && random() < 0.7 ? oneOf(hats, random()) : undefined
  const sky = skies.length > 0 && random() < 0.6 ? oneOf(skies, random()) : undefined

  return {
    show: {
      scene: scene.en,
      ...(hat !== undefined && { hat }),
      ...(sky !== undefined && { sky }),
    },
    seen: [...kept, scene.en],
  }
}

export const sceneOf = (task: Task, show: Show | undefined): Scene =>
  ALL.find(({ en }) => en === show?.scene) ?? SCENES[task][0]!

export const lookFor = (show: Show | undefined): Look =>
  lookOf(show?.hat, show?.sky)
