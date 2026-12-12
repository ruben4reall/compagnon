// The verdict on the conversation. Nothing here talks to the app.
import type { Measure } from '../types'
import type { Task } from './scenes'
import type { Figures, Words } from './words'

const MINUTE = 60_000
const NAP = 10 * MINUTE

export const HIGH = 70
export const FULL = 85

/** Time before the cache goes cold: 0 once it has, undefined if unknown. */
export const cacheLeft = (measure: Measure, now: number): number | undefined =>
  measure.cache === undefined
    ? undefined
    : Math.max(0, (measure.cache.expiresAt ?? 0) - now)

/** True when nothing has happened for a while. */
function isAsleep({ cache }: Measure, now: number): boolean {
  return (
    cache?.expiresAt !== undefined &&
    cache.life === '1h' &&
    now - (cache.expiresAt - 60 * MINUTE) > NAP
  )
}

export type Report = {
  isFine: boolean
  title: string
  advice: string
  mood: Extract<Task, 'idle' | 'asleep' | 'cold' | 'full'>
}

export function reportOn(
  measure: Measure,
  now: number,
  words: Words,
  { amount, percent, time }: Figures,
): Report {
  const context = measure.percent ?? 0
  const left = cacheLeft(measure, now)
  const toRead = measure.cache?.toRead ?? measure.tokens ?? 0
  const rest = isAsleep(measure, now) ? 'asleep' : 'idle'

  if (context >= FULL) {
    const [title = '', advice = ''] = words.full

    return { isFine: false, title, advice, mood: 'full' }
  }

  for (const name of ['fiveHours', 'week'] as const) {
    const limit = measure[name]

    if (limit !== undefined && limit.percent >= FULL) {
      return {
        isFine: false,
        title: words.planFull[name],
        advice: words.used(
          percent(limit.percent),
          limit.resetsAt === undefined || limit.resetsAt <= now
            ? undefined
            : time(limit.resetsAt - now),
        ),
        mood: 'full',
      }
    }
  }

  if (left === 0 && toRead >= 50_000) {
    return {
      isFine: false,
      title: words.cold,
      advice: words.coldAdvice(amount(toRead)),
      mood: 'cold',
    }
  }

  if (context >= HIGH) {
    const [title = '', advice = ''] = words.filling

    return { isFine: false, title, advice, mood: rest }
  }

  return {
    isFine: true,
    title: words.fine,
    advice: left === 0 ? words.coldButLight : words.nothing,
    mood: left === 0 ? 'cold' : rest,
  }
}
