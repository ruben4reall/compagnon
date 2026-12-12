import { describe, expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'

import { castOf, pick } from '../hooks/cast'
import { follow, progressOf } from '../hooks/plan'
import { glossaryOf, request, tidy } from '../hooks/refine'
import { reportOn } from '../hooks/report'
import { ALL, SCENES, TASKS } from '../hooks/scenes'
import type { Task } from '../hooks/scenes'
import { render } from '../hooks/stage'
import { taskIn, taskOf } from '../hooks/tasks'
import { countAll, hatsFor, lookOf, skiesFor } from '../hooks/wardrobe'
import { figures, languageOf, wordsIn } from '../hooks/words'
import type { Show } from '../types'

const MINUTE = 60_000
const NOON = 1_800_000_000_000
const SURFACES = ['terminal', 'desktop', 'vscode', 'mobile'] as const

const BAR = {
  plugin: 'compagnon',
  component: 'AbovePrompt',
  requestId: 'compagnon',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 12,
    bodyColumns: 96,
    scroll: { offset: 0, bodyRows: 12 },
    view: {},
  },
} as const

const BUSY = { ...BAR, props: { ...BAR.props, isWorking: true } } as const
const NARROW = { ...BAR, props: { ...BAR.props, bodyColumns: 50 } } as const

const PANE = {
  plugin: 'compagnon',
  component: 'Pane',
  requestId: 'compagnon',
  props: {
    title: 'Compagnon',
    isFocused: false,
    bodyColumns: 52,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 40 },
    view: {},
  },
} as const

type World = {
  percent?: number
  expiresIn?: number
  settings?: object
  files?: Record<string, string>
}

/** Plays the app's part beneath the mod: numbers, message box, model. */
function world(
  on: On,
  { percent = 42, expiresIn = 47, settings = {}, files = {} }: World = {},
) {
  const box = { text: '', cursor: 0 }
  const seen = { prompt: '', system: '', toasts: [] as string[] }
  const answer = { text: 'A clean message.', before: () => {} }
  const clock = mock.clock(on, { now: NOON })
  mock.env(on, { HOME: '/home/me' })
  mock.store(on)

  on('settings.read', () => ({ value: settings }) as never)
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.usage', (_, e) => ({
    value: {
      startedAt: NOON - 60 * MINUTE,
      context: {
        tokens: percent * 10_000,
        window: 1_000_000,
        percent,
        ...(e.breakdown !== undefined && {
          breakdown: {
            categories: [
              { id: 'messages', name: 'Messages', tokens: 300_000, color: 'claude', isDeferred: false, kind: 'used' },
              { id: 'memory_files', name: 'Memory', tokens: 9_000, color: 'claude', isDeferred: false, kind: 'used' },
              { id: 'free_space', name: 'Free', tokens: 600_000, color: 'claude', isDeferred: false, kind: 'free' },
            ],
            rawMaxTokens: 1_000_000,
          },
        }),
      },
      rateLimits: [
        { kind: 'five_hour', percentUsed: 23.5, resetsAt: new Date(NOON + 130 * MINUTE).toISOString() },
        { kind: 'seven_day', percentUsed: 61 },
      ],
      promptCache: {
        isWarm: expiresIn > 0,
        expiresAt: NOON + expiresIn * MINUTE,
        ttl: '1h',
        recacheTokens: 310_000,
      },
    } as never,
  }))
  on('prompt.read', () => ({ value: { ...box } }))
  on('prompt.fill', (_, e) => {
    box.text = e.text

    return { isFilled: true, text: e.text, cursor: e.text.length }
  })
  on('session.messages', () => ({
    value: [{ role: 'assistant', text: 'The bar is ready.', toolUses: [] }] as never,
  }))
  on('fs.read', (_, e) => ({ value: files[e.path] ?? '' }))
  on('tool.call', () => ({ result: {} }) as never)
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('model.complete', (_, e) => {
    seen.prompt = String(e.prompt)
    seen.system = String(e.system)
    answer.before()

    return { value: { isAnswered: true, text: answer.text, usage: {} } as never }
  })
  on('ui.toast', (_, e) => {
    seen.toasts.push(e.text)

    return { value: undefined } as never
  })

  return { box, seen, answer, clock }
}

const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const

describe('the bar', () => {
  test('shows the numbers on every surface', async ($, on) => {
    world(on)
    await $.session.start(START)

    for (const surface of SURFACES) {
      const ui = await $.ui.mount({ ...BAR, surface })
      for (const text of [/42%/, /cache warm/, /47\u00a0min/, /61%/]) {
        expect(await ui.find({ type: 'Text', text })).toBeDefined()
      }
      expect(await ui.find({ key: 'refine' })).toBeDefined()
      expect(await ui.find({ key: 'dashboard' })).toBeDefined()
      await ui.unmount()
    }
  })

  test('speaks French when Claude Code does, or when asked to', async ($, on) => {
    world(on, { settings: { language: 'french' } })
    await $.session.start(START)
    const ui = await $.ui.mount({ ...BAR, surface: 'desktop' })
    expect(await ui.find({ type: 'Text', text: /Tout va bien/ })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: /42\u00a0%/ })).toBeDefined()
    await ui.unmount()
  })

  test('fits narrow windows, and shrinks on demand', async ($, on) => {
    world(on)
    await $.session.start(START)
    const narrow = await $.ui.mount({ ...NARROW, surface: 'desktop' })
    expect(await narrow.find({ key: 'size' })).toBeUndefined()
    expect(await narrow.find({ key: 'refine' })).toBeDefined()
    await narrow.unmount()

    const ui = await $.ui.mount({ ...BAR, surface: 'desktop' })
    const height = async () =>
      (await ui.findAll({ type: 'Svg' })).map(one => Number(one.props.height))
    expect(await height()).toContain(34)
    await ui.press({ key: 'size' })
    expect(await height()).toContain(25.5)
    await ui.press({ key: 'size' })
    expect(await height()).toContain(34)
    await ui.unmount()
  })

  test('the cache goes cold on its own', async ($, on) => {
    const { clock } = world(on, { expiresIn: 2 })
    await $.session.start(START)
    const ui = await $.ui.mount({ ...BAR, surface: 'desktop' })
    expect(await ui.find({ type: 'Text', text: /cache warm/ })).toBeDefined()

    await clock.advance(3 * MINUTE)
    expect(await ui.find({ type: 'Text', text: 'cache cold' })).toBeDefined()
    expect(SCENES.cold.map(({ en }) => en)).toContain(
      (await ui.find({ key: 'character' }))?.props.label,
    )
    await ui.unmount()
  })

  test('at work, follows the plan and counts what was done', async ($, on) => {
    const { clock } = world(on)
    await $.session.start(START)
    const call = (fields: object) => $.tool.call(fields as never)
    const planned = (fields: object) =>
      call({ tool: 'mcp__ccd_turn__update_plan', ...fields })
    await planned({
      items: [
        { content: 'Read the code', status: 'in_progress' },
        { content: 'Ship it', status: 'pending' },
      ],
    })
    await planned({ advance: true })
    await call({ tool: 'Read', file_path: '/a' })
    await call({ tool: 'Edit', file_path: '/a' })
    await call({ tool: 'Edit', file_path: '/a' })
    await call({ tool: 'Edit', file_path: '/b' })
    await clock.advance(1000)

    for (const surface of SURFACES) {
      const ui = await $.ui.mount({ ...BUSY, surface })
      expect(await ui.find({ type: 'Text', text: 'Ship it' })).toBeDefined()
      expect(await ui.find({ type: 'Text', text: '2 of 2' })).toBeDefined()
      if (surface === 'desktop') {
        expect(
          await ui.find({ type: 'Text', text: /2 files changed  ·  1 read/ }),
        ).toBeDefined()
      }
      await ui.unmount()
    }
  })

  test('acts out what Claude is doing', async ($, on) => {
    const { clock } = world(on)
    await $.session.start(START)
    await $.turn.start({ turnId: 'turn-1' } as never)
    const ui = await $.ui.mount({ ...BUSY, surface: 'desktop' })
    const onStage = async () =>
      (await ui.find({ key: 'character' }))?.props.label as string
    const names = (task: Task) => castOf(task).map(({ en }) => en)
    expect(names('think')).toContain(await onStage())

    for (const [task, call] of [
      ['fix', { tool: 'Bash', command: 'node x.js', description: 'Fix the login bug' }],
      ['list', { tool: 'Bash', command: 'ls -la', description: 'Lister les fichiers' }],
      ['search', { tool: 'Grep', pattern: 'x' }],
    ] as const) {
      await clock.advance(7000)
      await $.tool.call(call as never)
      expect(names(task)).toContain(await onStage())
    }
    await ui.unmount()
  })

  test('changes scenes on its own, and when clicked', async ($, on) => {
    const { clock } = world(on)
    await $.session.start(START)
    const ui = await $.ui.mount({ ...BAR, surface: 'desktop' })
    const onStage = async () => (await ui.find({ key: 'character' }))?.props.label
    const first = await onStage()
    await ui.press({ key: 'character' })
    const second = await onStage()
    expect(second).not.toBe(first)
    await clock.advance(MINUTE + 10_000)
    expect(await onStage()).not.toBe(second)
    await ui.unmount()
  })
})

describe('Refine', () => {
  test('rewrites, then gives the original back', async ($, on) => {
    const { box, seen } = world(on)
    box.text = 'so uh basically do the thing'
    await $.session.start(START)
    const ui = await $.ui.mount({ ...BAR, surface: 'desktop' })

    await ui.press({ key: 'refine' })
    expect(box.text).toBe('A clean message.')
    expect(seen.prompt).toContain('so uh basically do the thing')
    expect(seen.prompt).toContain('Claude: The bar is ready.')
    expect(seen.system).not.toContain('Notes to spell')

    // "Shorter" starts from the original, not from the rewrite.
    await ui.press({ key: 'shorter' })
    expect(seen.prompt).toContain('so uh basically do the thing')

    await ui.press({ key: 'revert' })
    expect(box.text).toBe('so uh basically do the thing')
    expect(await ui.find({ key: 'revert' })).toBeUndefined()
    await ui.unmount()
  })

  test(
    'reads the glossary files, and nothing else',
    { options: { glossary: '~/words.md, /etc/missing.md' } },
    async ($, on) => {
      const { box, seen } = world(on, {
        files: { '/home/me/words.md': 'Glossary: "cube control" = kubectl\nMy diary' },
      })
      box.text = 'run cube control'
      await $.session.start(START)
      const ui = await $.ui.mount({ ...BAR, surface: 'desktop' })
      await ui.press({ key: 'refine' })
      expect(seen.system).toContain('"cube control" = kubectl')
      expect(seen.system).not.toContain('diary')
      await ui.unmount()
    },
  )

  test('never overwrites a message changed meanwhile', async ($, on) => {
    const { box, answer } = world(on)
    box.text = 'first draft'
    answer.before = () => {
      box.text = 'first draft, and this too'
    }
    await $.session.start(START)
    const ui = await $.ui.mount({ ...BAR, surface: 'desktop' })

    await ui.press({ key: 'refine' })
    expect(box.text).toBe('first draft, and this too')
    await ui.press({ key: 'replace' })
    expect(box.text).toBe('A clean message.')
    await ui.unmount()
  })

  test('empty message or command: nothing leaves', async ($, on) => {
    const { box, seen } = world(on)
    await $.session.start(START)
    const ui = await $.ui.mount({ ...BAR, surface: 'desktop' })
    await ui.press({ key: 'refine' })
    box.text = '/compact'
    await ui.press({ key: 'refine' })
    expect(seen.prompt).toBe('')
    expect(seen.toasts.length).toBe(2)
    await ui.unmount()
  })
})

test('the dashboard shows everywhere', async ($, on) => {
  world(on, { percent: 88 })
  await $.session.start(START)

  for (const surface of SURFACES) {
    const ui = await $.ui.mount({ ...PANE, surface })
    for (const text of [/almost full/, /CLAUDE\.md/, /880k of 1M/, /2\u00a0h\u00a010/]) {
      expect(await ui.find({ type: 'Text', text })).toBeDefined()
    }
    expect(await ui.find({ key: 'compact' })).toBeDefined()
    await ui.unmount()
  }
})

describe('the show', () => {
  test('every scene is different, named twice, and draws', () => {
    expect(new Set(ALL.map(({ en }) => en)).size).toBe(ALL.length)
    expect(new Set(ALL.map(({ fr }) => fr)).size).toBe(ALL.length)
    expect(new Set(ALL.map(scene => render(scene, 34))).size).toBe(ALL.length)

    for (const scene of ALL) {
      const hat = hatsFor(scene).at(-1)
      const drawing = render(scene, 34, lookOf(hat, skiesFor(scene).at(-1)))
      expect(drawing.length).toBeLessThan(20_000)
      expect(/undefined|NaN/.test(drawing)).toBe(false)
    }
  })

  test('every hat and every sky draws, and changes something', () => {
    const scene = ALL.find(({ en }) => en === 'Tightens a bolt')!
    const looks = [
      ...hatsFor(scene).map(hat => lookOf(hat, undefined)),
      ...skiesFor(scene).map(sky => lookOf(undefined, sky)),
    ]
    // The plain look is in both lists.
    expect(new Set(looks.map(look => render(scene, 34, look))).size).toBe(
      looks.length - 1,
    )
  })

  // scripts/count.ts draws and compares every single one of them.
  test('more than 80,000 animations', () => {
    expect(countAll(ALL)).toBeGreaterThan(80_000)
  })

  test('never the same scene twice before all have played', () => {
    for (const task of TASKS) {
      const all = castOf(task).length
      let seen: string[] = ['from elsewhere']
      let current: Show | undefined
      let turn = 0
      const played: string[] = []

      for (let i = 0; i < all * 2; i++) {
        const next = pick(task, seen, () => (turn++ * 0.37) % 1, current)
        seen = next.seen
        current = next.show
        played.push(next.show.scene)
      }

      expect(all).toBeGreaterThan(2)
      expect(new Set(played.slice(0, all)).size).toBe(all)
      expect(new Set(played.slice(all)).size).toBe(all)
      expect(played[all]).not.toBe(played[all - 1])
      expect(seen).toContain('from elsewhere')
    }
  })
})

describe('what Claude is doing', () => {
  test('a sentence, in English or in French', () => {
    for (const [sentence, task] of [
      ['List the open issues', 'list'],
      ['Lister les fichiers du projet', 'list'],
      ['Fix the commit hook', 'fix'],
      ['Commit the fix', 'save'],
      ['Réparer la page de connexion', 'fix'],
      ['Déployer le site', 'ship'],
      ['Supprimer les brouillons', 'clean'],
      ['Vérifier les réglages', 'test'],
      ['Comparer tes deux photos', 'measure'],
      ['Écrire le readme', 'write'],
      ['Attendre la fin du build', 'wait'],
      ['Traduire les textes', 'translate'],
      ['Clean up old branches', 'clean'],
      ['Take a screenshot', 'photo'],
      ['Hmm', undefined],
    ] as const) {
      expect([sentence, taskIn(sentence)]).toEqual([sentence, task])
    }
  })

  test('a command, when nothing describes it', () => {
    for (const [command, task] of [
      ['cd app && npm test', 'test'],
      ['npm run build', 'build'],
      ['git commit -m "x"', 'save'],
      ['git push', 'ship'],
      ['rm -rf dist', 'clean'],
      ['ls -la', 'list'],
      ['ssh server uptime', 'connect'],
      ['npm install left-pad', 'install'],
      ['./run-me', 'run'],
    ] as const) {
      expect([command, taskOf({ tool: 'Bash', command })]).toEqual([command, task])
    }
  })

  test('a tool, and the step it belongs to', () => {
    expect(taskOf({ tool: 'Read' }, 'Fix the bug')).toBe('read')
    expect(taskOf({ tool: 'Edit' }, 'Fix the bug')).toBe('fix')
    expect(taskOf({ tool: 'Edit' })).toBe('write')
    expect(taskOf({ tool: 'Grep' })).toBe('search')
    expect(taskOf({ tool: 'WebSearch' })).toBe('web')
    expect(taskOf({ tool: 'Agent' })).toBe('delegate')
    expect(taskOf({ tool: 'mcp__mail__send_message' })).toBe('send')
    expect(taskOf({ tool: 'mcp__unknown__thing' })).toBe('run')
  })
})

describe('the numbers', () => {
  test('written the way each language does', () => {
    const [en, fr] = [figures('english'), figures('french')]
    expect(en.amount(1_250_000)).toBe('1.3M')
    expect(fr.amount(1_250_000)).toBe('1,3\u00a0M')
    expect(en.amount(999)).toBe('999')
    expect(en.percent(41.6)).toBe('42%')
    expect(fr.time(61 * MINUTE)).toBe('1\u00a0h\u00a001')
    expect(en.time(5 * 24 * 60 * MINUTE)).toBe('5\u00a0days')
  })

  test('the language: the option, then the settings, then the system', () => {
    expect(languageOf('auto', undefined, 'fr_CH.UTF-8')).toBe('french')
    expect(languageOf('auto', 'english', 'fr_CH.UTF-8')).toBe('english')
    expect(languageOf('french', 'english', undefined)).toBe('french')
    expect(languageOf('auto', undefined, undefined)).toBe('english')
  })

  test('the plan advances, jumps and gets replaced', () => {
    const plan = follow([], {
      items: ['a', 'b', 'c'].map((content, i) => ({
        content,
        status: i === 0 ? 'in_progress' : 'pending',
      })),
    })
    expect(progressOf(follow(plan, { advance: true }))).toEqual({
      name: 'b',
      rank: 2,
      total: 3,
    })
    expect(progressOf(follow(plan, { done: [1, 2], start: 3 }))?.name).toBe('c')
    expect(progressOf([])).toBeUndefined()
  })

  test('asleep after ten minutes, overwhelmed at 85%', () => {
    const base = {
      window: 1_000_000,
      cache: { expiresAt: NOON + 45 * MINUTE, life: '1h' as const, causes: [] },
    }
    const mood = (percent: number) =>
      reportOn({ ...base, percent }, NOON, wordsIn('english'), figures('english'))
        .mood
    expect(mood(10)).toBe('asleep')
    expect(mood(85)).toBe('full')
  })

  test('a rewrite keeps attachments and has no long dash', () => {
    expect(tidy('Do this \u2014 fast', 'do this [Image #1]')).toBe(
      'Do this, fast\n[Image #1]',
    )
    expect(request('x', [])).not.toContain('last_messages')
    expect(glossaryOf('just notes')).toBe('just notes')
  })
})
