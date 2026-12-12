// Follows the list of steps Claude keeps while it works.
import type { Step } from '../types'

const STATES: Record<string, Step['state']> = {
  pending: 'todo',
  in_progress: 'doing',
  completed: 'done',
}

type Request = {
  items?: unknown
  todos?: unknown
  advance?: unknown
  done?: unknown
  start?: unknown
}

function listed(raw: unknown): Step[] | undefined {
  if (!Array.isArray(raw)) {
    return undefined
  }

  return raw.flatMap((one: { content?: unknown; status?: unknown }) =>
    typeof one?.content === 'string'
      ? [{ name: one.content, state: STATES[String(one.status)] ?? 'todo' }]
      : [],
  )
}

export function follow(plan: readonly Step[], request: Request): Step[] {
  const fresh = listed(request.items ?? request.todos)

  if (fresh !== undefined) {
    return fresh
  }

  let steps = [...plan]

  if (request.advance === true) {
    const next = steps.findIndex(({ state }) => state === 'todo')
    steps = steps.map((one, i) =>
      one.state === 'doing'
        ? { ...one, state: 'done' }
        : i === next
          ? { ...one, state: 'doing' }
          : one,
    )
  }

  if (Array.isArray(request.done)) {
    const over = request.done.map(Number)
    steps = steps.map((one, i) =>
      over.includes(i + 1) ? { ...one, state: 'done' } : one,
    )
  }

  if (typeof request.start === 'number') {
    steps = steps.map((one, i) =>
      i + 1 === request.start ? { ...one, state: 'doing' } : one,
    )
  }

  return steps
}

export type Progress = { name: string; rank: number; total: number }

export function progressOf(plan: readonly Step[]): Progress | undefined {
  if (plan.length === 0) {
    return undefined
  }

  const done = plan.filter(({ state }) => state === 'done').length
  const doing = plan.findIndex(({ state }) => state === 'doing')

  return {
    name: plan[doing]?.name ?? '',
    rank: doing === -1 ? done : doing + 1,
    total: plan.length,
  }
}
