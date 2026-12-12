export type Limit = { percent: number; resetsAt?: number }

export type Cache = {
  expiresAt?: number
  life: '5m' | '1h'
  toRead?: number
  causes: string[]
}

export type Measure = {
  tokens?: number
  window: number
  percent?: number
  cache?: Cache
  fiveHours?: Limit
  week?: Limit
}

export type Step = { name: string; state: 'todo' | 'doing' | 'done' }

/** What Claude has done since the conversation began. */
export type Tally = {
  files: string[]
  commands: number
  reads: number
  searches: number
}

export type Style = 'clear' | 'short' | 'detailed'

export type Refining =
  | { stage: 'none' }
  | { stage: 'writing'; before: string }
  // Rewritten, but the message changed meanwhile: ask before replacing it.
  | { stage: 'waiting'; before: string; after: string }
  | { stage: 'filled'; before: string; after: string }

/** A scene in its clothes: the scene's English name, a hat, a sky. */
export type Show = { scene: string; hat?: string; sky?: string }

declare module 'claude-code' {
  interface PluginState {
    compagnon: {
      language: 'english' | 'french'
      measure: Shaped<Measure | null>
      now: number
      isWorking: boolean
      hasJustFinished: boolean
      /** What Claude is doing, judging by its last tool. */
      task: string
      /** The scene drawn for each task. */
      shows: Shaped<Record<string, Show>>
      /** How many different scenes have been met, in every conversation. */
      met: number
      /** True: the bar holds on one line. */
      isSmall: boolean
      /** When Claude started working. */
      startedAt: number
      tally: Shaped<Tally>
      /** Tokens served from the cache, so never read again at full price. */
      served: number
      plan: Shaped<Step[]>
      refining: Shaped<Refining>
      turns: Shaped<number[]>
    }
  }
}
