// Every word the bar says, in English and in French.
export type Language = 'english' | 'french'

const MINUTE = 60_000
// A space that never breaks the line.
const _ = '\u00a0'

type Counted = readonly [one: string, many: string]

const english = {
  ready: 'Ready',
  context: 'Context',
  fiveHours: `5${_}h`,
  week: `7${_}d`,
  cacheWarm: (time: string) => `cache warm ${time}`,
  cacheCold: 'cache cold',
  served: (tokens: string) => `${tokens} tokens served from cache`,
  stepOf: (rank: number, total: number) => `${rank} of ${total}`,
  step: 'Step',
  files: ['file changed', 'files changed'] as Counted,
  commands: ['command', 'commands'] as Counted,
  reads: ['read', 'reads'] as Counted,
  searches: ['search', 'searches'] as Counted,
  hello: 'Write your message, I’ll take it from there.',
  acts: (scene: string) =>
    `Claude ${scene.charAt(0).toLowerCase()}${scene.slice(1)}`,
  working: 'Working',
  finished: 'All done!',
  done: 'Done',
  refine: 'Refine',
  refining: 'Rewriting your message…',
  refined: 'Message rewritten',
  readFirst: 'read it before you send it',
  changed: 'It’s ready, but your message has changed',
  replace: 'Replace',
  keep: 'Keep mine',
  revert: 'Go back',
  shorter: 'Shorter',
  longer: 'More detail',
  cancel: 'Cancel',
  compact: 'Compact',
  details: 'Details',
  dashboard: 'Dashboard',
  smaller: 'Smaller bar',
  bigger: 'Bigger bar',
  emptyDraft: 'Write or dictate your message first.',
  isCommand: 'That’s a command: nothing to rewrite.',
  refineFailed: 'The rewrite didn’t work. Your message hasn’t changed.',
  compacted: 'Conversation compacted.',
  busy: 'Wait for Claude to finish, then try again.',
  commandHelp: 'Open the dashboard: context, cache, plan',
  opened: 'Dashboard open.',
  full: ['The conversation is almost full', 'Compact it before your next big message.'],
  planFull: {
    fiveHours: 'The 5-hour limit is almost reached',
    week: 'The weekly limit is almost reached',
  },
  used: (percent: string, time?: string) =>
    `${percent} used.${time === undefined ? '' : ` Back to zero in ${time}.`}`,
  cold: 'The cache is cold',
  coldAdvice: (tokens: string) =>
    `Your next message reads everything again (${tokens} tokens) and weighs more on your plan. New topic? Start a new conversation.`,
  filling: ['The conversation is filling up', 'Think about compacting it soon.'],
  fine: 'All clear',
  coldButLight: 'The cache is cold, but the conversation is light.',
  nothing: 'Nothing to do.',
  causes: {
    system_prompt_changed: 'the instructions changed',
    tools_changed: 'the list of tools changed',
    model_changed: 'you changed the model',
    fast_mode_changed: 'fast mode changed',
    effort_changed: 'the effort level changed',
    thinking_mode_changed: 'the thinking mode changed',
    auto_mode_changed: 'auto mode changed',
    messages_rewritten: 'the conversation was compacted',
    ttl_expired_5m: 'more than 5 minutes without a message',
    ttl_expired_1h: 'more than an hour without a message',
    likely_server_side: 'something on the server side',
  } as Record<string, string>,
  firstMessage: 'Send a first message to see the numbers.',
  now: 'Right now',
  states: { done: 'done', doing: 'under way', todo: '' },
  outOf: (part: string, whole: string) => `${part} of ${whole}`,
  contextNote: 'This is the memory of the conversation. Details are estimates.',
  categories: {
    messages: 'The conversation',
    system_prompt: 'Claude’s instructions',
    system_tools: 'Claude’s tools',
    mcp_tools: 'Connectors',
    mcp_instructions: 'Connector instructions',
    memory_files: 'Your CLAUDE.md files',
    skills: 'Skills',
    custom_agents: 'Agents',
  } as Record<string, string>,
  cache: 'Cache',
  warmFor: (time: string) => `warm for ${time}`,
  coldWord: 'cold',
  warmNote:
    'While it’s warm, Claude doesn’t read the whole conversation again: your messages weigh less on your plan.',
  coldNote: (tokens: string | undefined, life: string) =>
    `With your next message, Claude reads everything again${tokens === undefined ? '' : ` (${tokens} tokens)`}, then the cache lasts ${life}.`,
  hour: 'an hour',
  fiveMinutes: '5 minutes',
  lastCause: (cause: string) => `Last time it read everything again: ${cause}.`,
  plan: 'Plan',
  overFiveHours: 'Over 5 hours',
  overWeek: 'This week',
  resetsIn: (percent: string, time?: string) =>
    time === undefined ? percent : `${percent}, back to zero in ${time}`,
  recent: 'Your last messages',
  tokens: (amount: string) => `${amount} tokens`,
  latest: 'The last one',
  heaviest: 'The heaviest',
  companion: 'Your companion',
  met: (some: number, all: number) => `${some} of ${all} scenes met`,
  onStage: 'On stage',
  dressed: (scene: string, hat?: string, sky?: string) =>
    [scene, hat && `with ${hat}`, sky].filter(Boolean).join(', '),
  another: 'Another animation',
  compactLong: 'Compact the conversation',
  compactNote:
    'Claude sums up the beginning and keeps what matters. Old details are lost.',
}

export type Words = typeof english

const french: Words = {
  ready: 'Prêt',
  context: 'Contexte',
  fiveHours: `5${_}h`,
  week: `7${_}j`,
  cacheWarm: time => `cache chaud ${time}`,
  cacheCold: 'cache froid',
  served: tokens => `${tokens} tokens repris du cache`,
  stepOf: (rank, total) => `${rank} sur ${total}`,
  step: 'Étape',
  files: ['fichier modifié', 'fichiers modifiés'],
  commands: ['commande', 'commandes'],
  reads: ['lecture', 'lectures'],
  searches: ['recherche', 'recherches'],
  hello: 'Écris ton message, je m’occupe du reste.',
  acts: scene => `Claude ${scene.charAt(0).toLowerCase()}${scene.slice(1)}`,
  working: 'En cours',
  finished: 'C’est fini !',
  done: 'Terminé',
  refine: 'Reprompter',
  refining: 'Je réécris ton message…',
  refined: 'Message réécrit',
  readFirst: 'relis avant d’envoyer',
  changed: 'C’est prêt, mais ton message a changé',
  replace: 'Remplacer',
  keep: 'Garder le mien',
  revert: 'Revenir',
  shorter: 'Plus court',
  longer: 'Plus détaillé',
  cancel: 'Annuler',
  compact: 'Alléger',
  details: 'Détails',
  dashboard: 'Tableau de bord',
  smaller: 'Réduire la barre',
  bigger: 'Agrandir la barre',
  emptyDraft: 'Écris ou dicte d’abord ton message.',
  isCommand: 'C’est une commande : rien à réécrire.',
  refineFailed: 'La réécriture n’a pas marché. Ton message n’a pas bougé.',
  compacted: 'Conversation allégée.',
  busy: 'Attends que Claude ait fini, puis réessaie.',
  commandHelp: 'Ouvre le tableau de bord : contexte, cache, forfait',
  opened: 'Tableau de bord ouvert.',
  full: ['Conversation presque pleine', 'Allège-la avant ton prochain gros message.'],
  planFull: {
    fiveHours: 'Forfait des 5 heures bientôt épuisé',
    week: 'Forfait de la semaine bientôt épuisé',
  },
  used: (percent, time) =>
    `${percent} utilisés.${time === undefined ? '' : ` Retour à zéro dans ${time}.`}`,
  cold: 'Cache froid',
  coldAdvice: tokens =>
    `Ton prochain message relira tout (${tokens} tokens) et pèsera plus sur ton forfait. Nouveau sujet ? Ouvre plutôt une nouvelle conversation.`,
  filling: ['Conversation bien remplie', 'Pense à l’alléger bientôt.'],
  fine: 'Tout va bien',
  coldButLight: 'Le cache est froid, mais la conversation est légère.',
  nothing: 'Rien à faire.',
  causes: {
    system_prompt_changed: 'les consignes ont changé',
    tools_changed: 'la liste des outils a changé',
    model_changed: 'tu as changé de modèle',
    fast_mode_changed: 'le mode rapide a changé',
    effort_changed: 'le niveau d’effort a changé',
    thinking_mode_changed: 'le mode de réflexion a changé',
    auto_mode_changed: 'le mode auto a changé',
    messages_rewritten: 'la conversation a été allégée',
    ttl_expired_5m: 'plus de 5 minutes sans message',
    ttl_expired_1h: 'plus d’une heure sans message',
    likely_server_side: 'raison côté serveur',
  },
  firstMessage: 'Envoie un premier message pour voir les chiffres.',
  now: 'En ce moment',
  states: { done: 'fait', doing: 'en cours', todo: '' },
  outOf: (part, whole) => `${part} sur ${whole}`,
  contextNote:
    'C’est la mémoire de cette conversation. Les détails sont estimés.',
  categories: {
    messages: 'La conversation',
    system_prompt: 'Consignes de Claude',
    system_tools: 'Outils de Claude',
    mcp_tools: 'Connecteurs',
    mcp_instructions: 'Notices des connecteurs',
    memory_files: 'Tes fichiers CLAUDE.md',
    skills: 'Skills',
    custom_agents: 'Agents',
  },
  cache: 'Cache',
  warmFor: time => `chaud, encore ${time}`,
  coldWord: 'froid',
  warmNote:
    'Tant qu’il est chaud, Claude ne relit pas toute la conversation : tes messages pèsent moins sur le forfait.',
  coldNote: (tokens, life) =>
    `Au prochain message, Claude relit tout${tokens === undefined ? '' : ` (${tokens} tokens)`}, puis le cache repart pour ${life}.`,
  hour: 'une heure',
  fiveMinutes: '5 minutes',
  lastCause: cause => `Dernière fois qu’il a tout relu : ${cause}.`,
  plan: 'Forfait',
  overFiveHours: 'Sur 5 heures',
  overWeek: 'Cette semaine',
  resetsIn: (percent, time) =>
    time === undefined ? percent : `${percent}, retour à zéro dans ${time}`,
  recent: 'Tes derniers messages',
  tokens: amount => `${amount} tokens`,
  latest: 'Le dernier',
  heaviest: 'Le plus lourd',
  companion: 'Ton compagnon',
  met: (some, all) => `${some} scènes vues sur ${all}`,
  onStage: 'En scène',
  dressed: (scene, hat, sky) =>
    [scene, hat && `avec ${hat}`, sky].filter(Boolean).join(', '),
  another: 'Une autre animation',
  compactLong: 'Alléger la conversation',
  compactNote:
    'Claude résume le début et garde l’essentiel. Les détails anciens disparaissent.',
}

const WORDS: Record<Language, Words> = { english, french }

export const wordsIn = (language: Language): Words => WORDS[language]

/** The option first, then Claude Code's language, then the system's. */
export function languageOf(
  option: unknown,
  settings: unknown,
  system: unknown,
): Language {
  const wanted = [option === 'auto' ? undefined : option, settings, system].find(
    (one): one is string => typeof one === 'string' && one !== '',
  )

  return wanted !== undefined && /^fr/i.test(wanted) ? 'french' : 'english'
}

/** Numbers and durations, written the way the language does. */
export const figures = (language: Language) => {
  const isFrench = language === 'french'

  return {
    percent: (value: number) => `${Math.round(value)}${isFrench ? _ : ''}%`,
    amount: (tokens: number) => {
      const [value, unit] =
        tokens >= 1_000_000
          ? [(tokens / 1_000_000).toFixed(1).replace('.0', ''), 'M']
          : tokens >= 1000
            ? [String(Math.round(tokens / 1000)), 'k']
            : [String(tokens), '']

      return unit === ''
        ? value
        : isFrench
          ? `${value.replace('.', ',')}${_}${unit}`
          : `${value}${unit}`
    },
    time: (ms: number) => {
      const minutes = Math.max(1, Math.round(ms / MINUTE))
      const hours = Math.floor(minutes / 60)
      const rest = minutes % 60

      if (hours >= 48) {
        return `${Math.round(hours / 24)}${_}${isFrench ? 'jours' : 'days'}`
      }

      if (hours === 0) {
        return `${minutes}${_}min`
      }

      return rest === 0
        ? `${hours}${_}h`
        : `${hours}${_}h${_}${String(rest).padStart(2, '0')}`
    },
  }
}

export type Figures = ReturnType<typeof figures>
