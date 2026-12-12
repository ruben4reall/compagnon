import { atom, read, update } from 'claude-code'
import type {
  EngineInterface,
  Register,
  RenderElement,
  SessionUsage,
} from 'claude-code'

import type { Measure, Refining, Step, Style, Tally } from '../types'
import { lookFor, pick, sceneOf } from './cast'
import * as gauges from './gauges'
import { follow, progressOf } from './plan'
import { glossaryOf, instructions, request, tidy } from './refine'
import { cacheLeft, FULL, HIGH, reportOn } from './report'
import { ALL } from './scenes'
import type { Task } from './scenes'
import { render, widthAt } from './stage'
import { taskIn, taskOf } from './tasks'
import { HATS, SKIES } from './wardrobe'
import { figures, languageOf, wordsIn } from './words'

const PANE = 'compagnon'
const NOTHING: Refining = { stage: 'none' }
const ZERO: Tally = { files: [], commands: 0, reads: 0, searches: 0 }

const language = atom({ plugin: 'compagnon', key: 'language' } as const, 'english')
const measure = atom({ plugin: 'compagnon', key: 'measure' } as const, null, {
  shape: 'measure-1',
})
const now = atom({ plugin: 'compagnon', key: 'now' } as const, 0)
const isWorking = atom({ plugin: 'compagnon', key: 'isWorking' } as const, false)
const hasJustFinished = atom(
  { plugin: 'compagnon', key: 'hasJustFinished' } as const,
  false,
)
const task = atom({ plugin: 'compagnon', key: 'task' } as const, 'think')
const shows = atom({ plugin: 'compagnon', key: 'shows' } as const, {}, {
  shape: 'shows-1',
})
const met = atom({ plugin: 'compagnon', key: 'met' } as const, 0)
const isSmall = atom({ plugin: 'compagnon', key: 'isSmall' } as const, false)
const startedAt = atom({ plugin: 'compagnon', key: 'startedAt' } as const, 0)
const tally = atom({ plugin: 'compagnon', key: 'tally' } as const, ZERO, {
  shape: 'tally-1',
})
const served = atom({ plugin: 'compagnon', key: 'served' } as const, 0)
const plan = atom({ plugin: 'compagnon', key: 'plan' } as const, [], {
  shape: 'plan-1',
})
const refining = atom({ plugin: 'compagnon', key: 'refining' } as const, NOTHING, {
  shape: 'refining-1',
})
const turns = atom({ plugin: 'compagnon', key: 'turns' } as const, [], {
  shape: 'turns-1',
})

// One and a half screen pixels per pixel of the character in the small bar,
// two in the big one: discreet, and always sharp on a Retina screen.
const SMALL = 25.5
const BIG = 34
// Wider than any window: the line takes all the space there is.
const FILL = 4000

const CATEGORY_COLORS: Record<string, string> = {
  messages: gauges.CORAL,
  system_prompt: '#8C7BC7',
  system_tools: '#6E93C4',
  mcp_tools: '#4FA3A0',
  mcp_instructions: '#79B8B4',
  memory_files: gauges.GREEN,
  skills: gauges.AMBER,
  custom_agents: '#B98A5E',
}

let abort: AbortController | undefined
let endOfParty: { cancel: () => void } | undefined
let lastChange = 0
let lastTask: Task | undefined

const strings = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.filter((one): one is string => typeof one === 'string')
    : []

type Figures = Pick<SessionUsage, 'context' | 'rateLimits' | 'promptCache'>

function measureOf({ context, rateLimits, promptCache }: Figures): Measure {
  const limit = (kind: string) => {
    const found = rateLimits.find(one => one.kind === kind)

    return found === undefined
      ? undefined
      : {
          percent: found.percentUsed,
          ...(found.resetsAt !== undefined && {
            resetsAt: Date.parse(found.resetsAt),
          }),
        }
  }
  const fiveHours = limit('five_hour')
  const week = limit('seven_day')

  return {
    window: context.window,
    ...(context.tokens !== undefined && { tokens: context.tokens }),
    ...(context.percent !== undefined && { percent: context.percent }),
    ...(fiveHours !== undefined && { fiveHours }),
    ...(week !== undefined && { week }),
    ...(promptCache !== undefined && {
      cache: {
        life: promptCache.ttl,
        causes: [...(promptCache.lastMissCauses ?? [])],
        ...(promptCache.expiresAt !== undefined && {
          expiresAt: promptCache.expiresAt,
        }),
        ...(promptCache.recacheTokens !== undefined && {
          toRead: promptCache.recacheTokens,
        }),
      },
    }),
  }
}

/** What the little one should be acting out at this very moment. */
async function currentTask($: EngineInterface): Promise<Task> {
  if ((await read($, refining)).stage === 'writing') {
    return 'refine'
  }

  if (await read($, isWorking)) {
    return (await read($, task)) as Task
  }

  if (await read($, hasJustFinished)) {
    return 'done'
  }

  const numbers = await read($, measure)
  const tongue = await read($, language)

  return numbers === null
    ? 'idle'
    : reportOn(numbers, await read($, now), wordsIn(tongue), figures(tongue)).mood
}

/** Changes the scene, and remembers the ones already seen, everywhere. */
async function change($: EngineInterface, next: Task) {
  const seen = strings(await $.store.get('seen'))
  const known = strings(await $.store.get('met')).filter(name =>
    ALL.some(({ en }) => en === name),
  )
  const result = pick(next, seen, Math.random, (await read($, shows))[next])
  lastChange = await $.clock.now()
  lastTask = next
  await $.store.set('seen', result.seen)

  if (!known.includes(result.show.scene)) {
    known.push(result.show.scene)
    await $.store.set('met', known)
  }

  await update($, shows, before => ({ ...before, [next]: result.show }))
  await update($, met, () => known.length)
}

/** A new scene every 20 s at work, every minute at rest. */
async function rotate($: EngineInterface) {
  const next = await currentTask($)
  const pace = (await read($, isWorking)) ? 20_000 : 60_000

  if (next !== lastTask || (await $.clock.now()) - lastChange >= pace) {
    await change($, next)
  }
}

/** Claude turns to something else: so does the little one. */
async function turnTo($: EngineInterface, next: Task) {
  const time = await $.clock.now()

  // Never more than one change every 6 s, or there is nothing left to see.
  if (next !== (await read($, task)) && time - lastChange >= 6000) {
    await update($, task, () => next)
    await change($, next)
  }
}

async function watch(
  $: EngineInterface,
  call: { tool: string; command?: unknown; description?: unknown; file_path?: unknown },
) {
  const isPlan =
    call.tool === 'mcp__ccd_turn__update_plan' || call.tool === 'TodoWrite'

  if (isPlan) {
    await update($, plan, (steps): Step[] =>
      follow(steps, call as Parameters<typeof follow>[1]),
    )
  }

  const step = progressOf(await read($, plan))?.name ?? ''
  const next = isPlan ? (taskIn(step) ?? 'plan') : taskOf(call, step)
  await turnTo($, next)

  const file = call.file_path
  const kind = taskOf({ tool: call.tool })
  await update($, tally, (before): Tally => ({
    files:
      kind !== 'write' || typeof file !== 'string' || before.files.includes(file)
        ? before.files
        : [...before.files, file].slice(-999),
    commands: before.commands + (call.tool === 'Bash' ? 1 : 0),
    reads: before.reads + (kind === 'read' ? 1 : 0),
    searches: before.searches + (kind === 'search' || kind === 'web' ? 1 : 0),
  }))
}

async function resize($: EngineInterface) {
  const next = !(await read($, isSmall))
  await update($, isSmall, () => next)
  await $.store.set('small', next)
}

// The countdown only redraws the bar when a number on screen changes.
async function tick($: EngineInterface) {
  const numbers = await read($, measure)
  const before = await read($, now)
  const after = await $.clock.now()
  const start = (await read($, isWorking)) ? await read($, startedAt) : after
  const { time } = figures('english')

  if (numbers === null) {
    return
  }

  const shown = (moment: number) =>
    [
      cacheLeft(numbers, moment) ?? 0,
      (numbers.fiveHours?.resetsAt ?? moment) - moment,
      (numbers.week?.resetsAt ?? moment) - moment,
      moment - start,
    ]
      .map(left => (left > 0 ? time(left) : ''))
      .join()

  if (shown(before) !== shown(after)) {
    await update($, now, () => after)
  }
}

async function openDashboard($: EngineInterface) {
  await $.ui.open({ id: PANE, title: 'Compagnon', columns: 52 })
}

async function readGlossary($: EngineInterface, list: string): Promise<string> {
  const home = (await $.env.get('HOME')) ?? ''
  const files = list
    .split(',')
    .map(file => file.trim().replace(/^~(?=\/)/, home))
    .filter(Boolean)
  const notes = await Promise.all(
    files.map(file => $.fs.read(file).catch(() => '')),
  )

  return notes
    .map(one => glossaryOf(String(one)))
    .filter(Boolean)
    .join('\n')
}

async function fill($: EngineInterface, before: string, after: string) {
  const { isFilled } = await $.prompt.fill({ text: after, mode: 'replace' })
  const stage = isFilled ? 'filled' : 'waiting'
  await update($, refining, (): Refining => ({ stage, before, after }))
}

async function refine($: EngineInterface, style: Style, glossary: string) {
  const words = wordsIn(await read($, language))
  const box = await $.prompt.read()
  const state = await read($, refining)
  // "Shorter" starts again from the original, not from the rewrite.
  const draft =
    state.stage === 'filled' && box.text === state.after
      ? state.before
      : box.text

  if (draft.trim() === '' || draft.trimStart().startsWith('/')) {
    $.ui.toast(draft.trim() === '' ? words.emptyDraft : words.isCommand)

    return
  }

  const mine = new AbortController()
  abort?.abort()
  abort = mine
  await change($, 'refine')
  await update($, refining, (): Refining => ({ stage: 'writing', before: draft }))

  const [notes, messages] = await Promise.all([
    readGlossary($, glossary),
    $.session.messages({ last: 16 }),
  ])
  const answer = await $.model.complete(
    {
      model: 'sonnet',
      effort: 'low',
      maxTokens: 4000,
      timeoutMs: 60_000,
      system: instructions(style, notes),
      prompt: request(draft, 'deny' in messages ? [] : messages),
    },
    { signal: mine.signal },
  )

  // Canceled, or replaced by another rewrite: touch nothing any more.
  if (abort !== mine || mine.signal.aborted) {
    return
  }

  abort = undefined

  if (!answer.isAnswered) {
    await update($, refining, () => NOTHING)
    $.ui.toast(words.refineFailed)

    return
  }

  const after = tidy(answer.text, draft)

  if ((await $.prompt.read()).text === box.text) {
    await fill($, draft, after)
  } else {
    await update(
      $,
      refining,
      (): Refining => ({ stage: 'waiting', before: draft, after }),
    )
  }
}

async function cancel($: EngineInterface) {
  abort?.abort()
  abort = undefined
  await update($, refining, () => NOTHING)
}

async function revert($: EngineInterface, before: string) {
  await $.prompt.fill({ text: before, mode: 'replace' })
  await update($, refining, () => NOTHING)
}

async function compact($: EngineInterface) {
  const words = wordsIn(await read($, language))

  try {
    const { skip } = await $.session.compact()
    $.ui.toast(skip ?? words.compacted)
  } catch {
    $.ui.toast(words.busy)
  }
}

async function start($: EngineInterface, option: unknown) {
  const tongue = languageOf(
    option,
    await $.settings.read({ key: 'language' }).catch(() => undefined),
    await $.env.get('LANG').catch(() => undefined),
  )
  const isBarSmall = (await $.store.get('small')) === true
  const usage = await $.session.usage()
  const time = await $.clock.now()

  await update($, language, () => tongue)
  await update($, isSmall, () => isBarSmall)
  await update($, isWorking, () => false)
  await update($, hasJustFinished, () => false)
  await update($, plan, () => [])
  // A rewrite cut short by a restart will never end.
  await update($, refining, state => (state.stage === 'writing' ? NOTHING : state))
  await update($, measure, () => measureOf(usage))
  await update($, now, () => time)
  await change($, await currentTask($))
  await $.command.register({
    name: 'compagnon',
    description: wordsIn(tongue).commandHelp,
  })
}

export const register: Register = (on, options) => {
  const glossary = typeof options.glossary === 'string' ? options.glossary : ''

  on('session.start', async ($, e, next) => {
    await start($, options.language)
    $.clock.every(15_000, () => tick($))
    $.clock.every(5000, () => rotate($))

    return next(e)
  })

  on('command.run', { command: 'compagnon' }, async $ => {
    await openDashboard($)

    return { text: wordsIn(await read($, language)).opened }
  })

  on('session.measure', async ($, e, next) => {
    const time = await $.clock.now()
    await update($, measure, () => measureOf(e))
    await update($, now, () => time)

    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    if ((await read($, refining)).stage !== 'none') {
      await cancel($)
    }

    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    if (e.agentId === undefined) {
      // The show must never get in the way of the work.
      await watch($, e).catch(() => undefined)
    }

    return next(e)
  })

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) {
      const time = await $.clock.now()
      await update($, hasJustFinished, () => false)
      await update($, task, () => 'think')
      await change($, 'think')
      await update($, startedAt, () => time)
      await update($, now, () => time)
      await update($, isWorking, () => true)
    }

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId !== undefined) {
      return next(e)
    }

    await update($, isWorking, () => false)
    await update($, plan, () => [])

    if (e.usage !== undefined) {
      const {
        input_tokens,
        cache_creation_input_tokens,
        cache_read_input_tokens,
        output_tokens,
      } = e.usage
      const weight = input_tokens + cache_creation_input_tokens + output_tokens
      await update($, turns, list => [...list, weight].slice(-20))
      await update($, served, before => before + cache_read_input_tokens)
    }

    if (!e.isAborted) {
      await change($, 'done')
      await update($, hasJustFinished, () => true)
      endOfParty?.cancel()
      endOfParty = $.clock.after(9000, () =>
        update($, hasJustFinished, () => false),
      )
    }

    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }

    const { Box, Button, Text } = $.ui.resolve(e)
    const Svg = e.surface === 'terminal' ? undefined : $.ui.resolve(e).Svg
    const tongue = await read($, language)
    const words = wordsIn(tongue)
    const { amount, percent, time } = figures(tongue)
    const isDesktop = e.surface === 'desktop'
    const columns = e.props.bodyColumns
    const isNarrow = columns < 64
    const canGrow = Svg !== undefined && columns >= 76
    const isBig = canGrow && !(await read($, isSmall))
    const height = isBig ? BIG : SMALL
    const isBusy = e.props.isWorking
    const numbers = await read($, measure)
    const moment = await read($, now)
    const state = await read($, refining)
    const isParty = (await read($, hasJustFinished)) && !isBusy
    const steps = await read($, plan)
    const report =
      numbers === null
        ? undefined
        : reportOn(numbers, moment, words, { amount, percent, time })
    const doing: Task =
      state.stage === 'writing'
        ? 'refine'
        : isBusy
          ? ((await read($, task)) as Task)
          : isParty
            ? 'done'
            : (report?.mood ?? 'idle')
    const show = (await read($, shows))[doing]
    const scene = sceneOf(doing, show)
    const sceneName = tongue === 'french' ? scene.fr : scene.en

    const drawing = Svg !== undefined && (
      <Svg
        source={render(scene, height, lookFor(show))}
        alt={sceneName}
        width={widthAt(height)}
        height={height}
      />
    )
    // On a computer, click it and it does something else.
    const character = !drawing ? (
      <Text color="claude">✻</Text>
    ) : isDesktop ? (
      <Button
        key="character"
        plain
        label={sceneName}
        onPress={() => change($, doing)}
      >
        {drawing}
      </Button>
    ) : (
      drawing
    )

    const span = isDesktop
      ? undefined
      : Math.max(90, Math.round(columns * 7) - widthAt(height) - 24)
    const line = (source: string, alt: string) =>
      Svg !== undefined && (
        <Svg source={source} alt={alt} width={span ?? FILL} height={4} />
      )

    const used = numbers?.percent
    const left = numbers === null ? undefined : cacheLeft(numbers, moment)
    const level = (value: number) =>
      value >= FULL ? 'error' : value >= HIGH ? 'warning' : undefined
    const bit = (text: string, color?: string): RenderElement =>
      color === undefined ? (
        <Text>{text}</Text>
      ) : (
        <Text color={color}>{text}</Text>
      )
    const limits = [
      [words.fiveHours, numbers?.fiveHours?.percent],
      [words.week, numbers?.week?.percent],
    ] as const

    const context =
      used === undefined ? words.ready : `${words.context} ${percent(used)}`
    const progress = isBusy ? progressOf(steps) : undefined
    const rank =
      progress === undefined
        ? undefined
        : words.stepOf(progress.rank, progress.total)
    const isResting = state.stage === 'none' && !isBusy && !isParty

    let title = context
    let details: RenderElement[] = [bit(context)]
    let bar = line(
      gauges.gauge((used ?? 0) / 100, gauges.levelColor(used ?? 0), span),
      context,
    )

    if (state.stage === 'writing') {
      title = words.refining
      details = []
      bar = line(gauges.busy(span), words.working)
    } else if (state.stage === 'waiting') {
      title = words.changed
      details = []
    } else if (state.stage === 'filled') {
      title = words.refined
      details = [bit(words.readFirst)]
    } else if (progress !== undefined && rank !== undefined) {
      title = progress.name || words.acts(sceneName)
      details = [bit(rank)]
      bar = line(
        gauges.stepLine(steps.map(one => one.state), span),
        `${words.step} ${rank}`,
      )
    } else if (isBusy) {
      title = words.acts(sceneName)
      bar = line(gauges.busy(span), words.working)
    } else if (isParty) {
      title = words.finished
      bar = line(gauges.gauge(1, gauges.CORAL, span), words.done)
    } else {
      // Little room: only what deserves attention.
      const isTight = isNarrow || (used ?? 0) >= FULL
      details = [
        ...(left === undefined
          ? []
          : left > 0
            ? [bit(words.cacheWarm(time(left)))]
            : [bit(words.cacheCold, gauges.FROST)]),
        ...limits.flatMap(([name, value]) =>
          value === undefined || (isTight && value < HIGH)
            ? []
            : [bit(`${name} ${percent(value)}`, level(value))],
        ),
      ]
    }

    const alarm = isResting && used !== undefined ? level(used) : undefined

    const buttons: RenderElement[] =
      state.stage === 'writing'
        ? [
            <Button
              key="cancel"
              label={words.cancel}
              onPress={() => cancel($)}
            />,
          ]
        : state.stage === 'waiting'
          ? [
              <Button
                key="replace"
                label={words.replace}
                variant="primary"
                onPress={() => fill($, state.before, state.after)}
              />,
              <Button key="keep" label={words.keep} onPress={() => cancel($)} />,
            ]
          : state.stage === 'filled'
            ? [
                <Button
                  key="revert"
                  label={words.revert}
                  onPress={() => revert($, state.before)}
                />,
                <Button
                  key="shorter"
                  label={words.shorter}
                  dimColor
                  onPress={() => refine($, 'short', glossary)}
                />,
                <Button
                  key="longer"
                  label={words.longer}
                  dimColor
                  onPress={() => refine($, 'detailed', glossary)}
                />,
              ]
            : [
                ...(used !== undefined && used >= FULL && !isBusy
                  ? [
                      <Button
                        key="compact"
                        label={words.compact}
                        variant="primary"
                        onPress={() => compact($)}
                      />,
                    ]
                  : []),
                <Button
                  key="refine"
                  label={words.refine}
                  onPress={() => refine($, 'clear', glossary)}
                />,
                ...(isBig
                  ? []
                  : [
                      <Button
                        key="dashboard"
                        label={words.details}
                        dimColor
                        onPress={() => openDashboard($)}
                      />,
                    ]),
              ]

    if (canGrow && state.stage !== 'writing') {
      buttons.push(
        <Button
          key="size"
          label={isBig ? words.smaller : words.bigger}
          dimColor
          onPress={() => resize($)}
        >
          <Text>{isBig ? '▾' : '▴'}</Text>
        </Button>,
      )
    }

    if (isBig) {
      const isFine = isResting && report?.isFine === true
      const hasLine = state.stage === 'writing' || isBusy
      const { files, commands, reads, searches } = await read($, tally)
      const saved = await read($, served)
      const begun = await read($, startedAt)
      const gauge = (name: string, value: number) => {
        const color = level(value)

        return (
          <Box alignItems="center" columnGap="xs" flexShrink={0}>
            <Svg
              source={gauges.ring(value / 100, gauges.levelColor(value))}
              alt={name}
              width={14}
              height={14}
            />
            <Text tabular>
              {name}{' '}
              <Text
                weight="medium"
                {...(color !== undefined && { color })}
              >
                {percent(value)}
              </Text>
            </Text>
          </Box>
        )
      }
      const count = (n: number, [one, many]: readonly [string, string]) =>
        n === 0 ? [] : [`${n} ${n === 1 ? one : many}`]
      const activity = [
        ...(isBusy && begun > 0 ? [time(moment - begun)] : []),
        ...count(files.length, words.files),
        ...count(commands, words.commands),
        ...count(reads, words.reads),
        ...count(searches, words.searches),
      ]
      const below =
        (isResting && !isFine ? report?.advice : undefined) ??
        (activity.length > 0 ? activity.join('  ·  ') : words.hello)
      const aside =
        rank ?? (state.stage === 'filled' ? words.readFirst : undefined)

      return (
        <Box key="bar" width="100%" flexDirection="column" rowGap="xs">
          <Box
            alignItems="center"
            justifyContent="space-between"
            columnGap="md"
          >
            <Box alignItems="center" columnGap="md" minWidth={0} flexShrink={1}>
              {used !== undefined && gauge(words.context, used)}
              {limits.map(
                ([name, value]) => value !== undefined && gauge(name, value),
              )}
              {left !== undefined && state.stage === 'none' && (
                <Text
                  tabular
                  maxLines={1}
                  {...(left > 0 ? { dimColor: true } : { color: gauges.FROST })}
                >
                  {left > 0 ? words.cacheWarm(time(left)) : words.cacheCold}
                </Text>
              )}
            </Box>
            <Box alignItems="center" columnGap="xs" flexShrink={0}>
              {buttons}
            </Box>
          </Box>
          <Box columnGap="md">
            <Box
              flexShrink={0}
              alignSelf="flex-end"
              // Its feet on the edge of the message box.
              {...(isDesktop && { marginBottom: -1 })}
            >
              {character}
            </Box>
            <Box
              flexDirection="column"
              flexGrow={1}
              minWidth={0}
              width={0}
              rowGap="xs"
            >
              <Box
                justifyContent="space-between"
                alignItems="center"
                columnGap="md"
              >
                <Box flexShrink={1} minWidth={0}>
                  <Text
                    weight="semibold"
                    tabular
                    maxLines={1}
                    wrap="truncate-end"
                    {...(alarm !== undefined && { color: alarm })}
                  >
                    {isFine && <Text color={gauges.GREEN}>✓ </Text>}
                    {isResting ? (report?.title ?? words.ready) : title}
                  </Text>
                </Box>
                {aside !== undefined ? (
                  <Text dimColor tabular>
                    {aside}
                  </Text>
                ) : (
                  !hasLine &&
                  saved > 0 &&
                  columns >= 88 && (
                    <Box
                      flexShrink={0}
                      borderStyle="round"
                      borderColor={gauges.GREEN}
                      paddingX="sm"
                      paddingY={0.2}
                    >
                      <Text size="caption" tabular color={gauges.GREEN}>
                        {words.served(amount(saved))}
                      </Text>
                    </Box>
                  )
                )}
              </Box>
              {hasLine && bar}
              <Box
                justifyContent="space-between"
                alignItems="center"
                columnGap="md"
              >
                <Box flexShrink={1} minWidth={0}>
                  <Text dimColor tabular maxLines={1} wrap="truncate-end">
                    {below}
                  </Text>
                </Box>
                <Button
                  key="dashboard"
                  label={`${words.dashboard} ↗`}
                  plain
                  dimColor
                  onPress={() => openDashboard($)}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      )
    }

    const aside = details.length > 0 && (
      <Box flexShrink={0}>
        <Text dimColor size="caption" tabular>
          {details.flatMap((one, i) => (i === 0 ? [one] : ['  ·  ', one]))}
        </Text>
      </Box>
    )

    return (
      <Box
        key="bar"
        width="100%"
        alignItems="center"
        columnGap="md"
        rowGap="xs"
        flexWrap={isNarrow ? 'wrap' : 'nowrap'}
        {...(isDesktop && { marginY: -0.5 })}
      >
        <Box
          alignItems="center"
          columnGap="sm"
          flexGrow={1}
          minWidth={0}
          width={isNarrow ? '100%' : 0}
        >
          <Box
            flexShrink={0}
            {...(isDesktop && {
              // Its feet on the edge of the message box.
              alignSelf: 'flex-end' as const,
              marginBottom: -0.5,
            })}
          >
            {character}
          </Box>
          <Box
            flexDirection="column"
            flexGrow={1}
            minWidth={0}
            width={0}
            {...(isDesktop && { rowGap: 0.5 })}
          >
            <Box
              justifyContent="space-between"
              alignItems="center"
              columnGap="md"
            >
              <Box flexShrink={1} minWidth={0}>
                <Text
                  weight="medium"
                  tabular
                  maxLines={1}
                  wrap="truncate-end"
                  {...(alarm !== undefined && { color: alarm })}
                >
                  {title}
                </Text>
              </Box>
              {!isNarrow && aside}
            </Box>
            {bar}
          </Box>
        </Box>
        <Box alignItems="center" columnGap="xs" rowGap="xs" flexWrap="wrap">
          {buttons}
          {isNarrow && aside}
        </Box>
      </Box>
    )
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const Svg = e.surface === 'terminal' ? undefined : $.ui.resolve(e).Svg
    const tongue = await read($, language)
    const words = wordsIn(tongue)
    const { amount, percent, time } = figures(tongue)
    const numbers = await read($, measure)
    const moment = await read($, now)
    const isBusy = await read($, isWorking)

    if (numbers === null) {
      return <Text dimColor>{words.firstMessage}</Text>
    }

    const report = reportOn(numbers, moment, words, { amount, percent, time })
    const left = cacheLeft(numbers, moment)
    const doing: Task =
      (await read($, refining)).stage === 'writing'
        ? 'refine'
        : isBusy
          ? ((await read($, task)) as Task)
          : (await read($, hasJustFinished))
            ? 'done'
            : report.mood
    const show = (await read($, shows))[doing]
    const scene = sceneOf(doing, show)
    const sceneName = tongue === 'french' ? scene.fr : scene.en
    const isWidget = e.props.placement === 'widget'
    const height = isWidget ? 34 : 51
    const known = await read($, met)

    const heading = (
      <Box flexDirection="column" rowGap="sm">
        {Svg === undefined ? (
          <Text color="claude">✻</Text>
        ) : (
          <Svg
            source={render(scene, height, lookFor(show))}
            alt={sceneName}
            width={widthAt(height)}
            height={height}
          />
        )}
        <Box flexDirection="column">
          <Text size="heading" weight="semibold">
            {isBusy ? words.acts(sceneName) : report.title}
          </Text>
          {!isBusy && <Text dimColor>{report.advice}</Text>}
        </Box>
      </Box>
    )

    if (isWidget) {
      return (
        <Box flexDirection="column" rowGap="xs">
          {heading}
          <Text size="footnote" tabular>
            {numbers.percent === undefined
              ? ''
              : `${words.context} ${percent(numbers.percent)}`}
          </Text>
        </Box>
      )
    }

    const { context } = await $.session.usage({ breakdown: 'summary' })
    const parts = (context.breakdown?.categories ?? [])
      .flatMap(({ kind, isDeferred, tokens, id }) => {
        const color = CATEGORY_COLORS[id ?? '']
        const name = words.categories[id ?? '']

        return kind === undefined || isDeferred || tokens <= 0 || !color || !name
          ? []
          : [{ name, color, tokens }]
      })
      .sort((a, b) => b.tokens - a.tokens)
    const room = context.breakdown?.rawMaxTokens ?? numbers.window
    const weights = await read($, turns)
    const steps = await read($, plan)
    const progress = progressOf(steps)
    const cause = (numbers.cache?.causes ?? [])
      .map(one => words.causes[one])
      .find(one => one !== undefined)

    const span =
      e.surface === 'desktop' ? undefined : Math.max(160, e.props.bodyColumns * 6)
    const section = (name: string, value: string, body: RenderElement[]) => (
      <Box flexDirection="column" rowGap="xs">
        <Box justifyContent="space-between" columnGap="md">
          <Text weight="semibold">{name}</Text>
          <Text tabular weight="medium">
            {value}
          </Text>
        </Box>
        {body}
      </Box>
    )
    const line = (source: string, alt: string, thickness: number) =>
      Svg === undefined ? (
        <Text dimColor>{alt}</Text>
      ) : (
        <Svg source={source} alt={alt} width={span ?? FILL} height={thickness} />
      )
    const row = (name: string, value: string, color?: string) => (
      <Box justifyContent="space-between" columnGap="md">
        <Text size="footnote" dimColor>
          {color !== undefined && <Text color={color}>● </Text>}
          {name}
        </Text>
        <Text size="footnote" tabular dimColor>
          {value}
        </Text>
      </Box>
    )
    const note = (text: string) => (
      <Text size="footnote" dimColor>
        {text}
      </Text>
    )
    const limit = (name: string, one: Measure['week']) =>
      one === undefined
        ? []
        : [
            row(
              name,
              words.resetsIn(
                percent(one.percent),
                one.resetsAt === undefined || one.resetsAt <= moment
                  ? undefined
                  : time(one.resetsAt - moment),
              ),
            ),
            line(
              gauges.gauge(one.percent / 100, gauges.levelColor(one.percent), span),
              `${name}: ${percent(one.percent)}`,
              4,
            ),
          ]
    const limits = [
      ...limit(words.overFiveHours, numbers.fiveHours),
      ...limit(words.overWeek, numbers.week),
    ]

    return (
      <Box flexDirection="column" rowGap="lg" padding="sm">
        {heading}
        {progress !== undefined &&
          section(
            words.now,
            words.stepOf(progress.rank, progress.total),
            steps.map(({ name, state }) => (
              <Box justifyContent="space-between" columnGap="md">
                <Text
                  size="footnote"
                  dimColor={state !== 'doing'}
                  {...(state === 'doing' && { weight: 'medium' as const })}
                >
                  {name}
                </Text>
                <Text size="footnote" dimColor>
                  {words.states[state]}
                </Text>
              </Box>
            )),
          )}
        {section(
          words.context,
          numbers.tokens === undefined
            ? ''
            : words.outOf(amount(numbers.tokens), amount(numbers.window)),
          [
            line(
              gauges.stack(
                parts.map(({ tokens, color }) => ({ part: tokens / room, color })),
                span,
              ),
              numbers.percent === undefined
                ? words.context
                : `${words.context} ${percent(numbers.percent)}`,
              8,
            ),
            ...parts.map(({ name, tokens, color }) =>
              row(name, amount(tokens), color),
            ),
            note(words.contextNote),
          ],
        )}
        {left !== undefined &&
          section(
            words.cache,
            left > 0 ? words.warmFor(time(left)) : words.coldWord,
            [
              note(
                left > 0
                  ? words.warmNote
                  : words.coldNote(
                      numbers.cache?.toRead === undefined
                        ? undefined
                        : amount(numbers.cache.toRead),
                      numbers.cache?.life === '1h' ? words.hour : words.fiveMinutes,
                    ),
              ),
              ...(cause === undefined ? [] : [note(words.lastCause(cause))]),
            ],
          )}
        {limits.length > 0 && section(words.plan, '', limits)}
        {weights.length > 0 &&
          section(words.recent, '', [
            line(
              gauges.sticks(weights, span),
              `${words.latest}: ${words.tokens(amount(weights.at(-1) ?? 0))}`,
              44,
            ),
            row(words.latest, words.tokens(amount(weights.at(-1) ?? 0))),
            row(words.heaviest, words.tokens(amount(Math.max(...weights)))),
          ])}
        {section(words.companion, words.met(known, ALL.length), [
          line(
            gauges.gauge(known / ALL.length, gauges.CORAL, span),
            words.met(known, ALL.length),
            4,
          ),
          row(
            words.onStage,
            words.dressed(
              sceneName,
              HATS[show?.hat ?? '']?.[tongue === 'french' ? 'fr' : 'en'],
              SKIES[show?.sky ?? '']?.[tongue === 'french' ? 'fr' : 'en'],
            ),
          ),
          <Box>
            <Button
              key="another"
              label={words.another}
              onPress={() => change($, doing)}
            />
          </Box>,
        ])}
        {(numbers.percent ?? 0) >= 50 && !isBusy && (
          <Box flexDirection="column" rowGap="xs">
            <Box>
              <Button
                key="compact"
                label={words.compactLong}
                onPress={() => compact($)}
              />
            </Box>
            {note(words.compactNote)}
          </Box>
        )}
      </Box>
    )
  })
}
