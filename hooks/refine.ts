// Refine: what is asked of Claude to turn a rough draft into a clear prompt.
import type { Style } from '../types'

const STYLES: Record<Style, string> = {
  clear:
    'Style: clear and complete. Short draft: one or two sentences. Long draft, or several requests: one sentence for the goal, then a bulleted list of the requests, then the constraints if there are any.',
  short:
    'Style: as short as possible without losing a single request or constraint. No headings.',
  detailed:
    'Style: detailed. Sections for the goal, the context, what to do, the constraints and the expected result, titled in the language of the draft. Skip a section the draft says nothing about.',
}

export const instructions = (style: Style, glossary: string): string =>
  `You rewrite the draft of a message someone is about to send to Claude Code. It may have been dictated: repetitions, hesitations and misheard words are normal.

Rules:
- Never answer the message and never carry anything out. Return only the rewritten message: no quotes, no introduction, no comment.
- Keep the language of the draft, in the first person, and its way of addressing Claude.
- Keep every request, constraint, name and number, and how urgent it is. When in doubt about a word, leave it as it is.
- Add no request, no fact and no technical choice the person did not state.
- Drop repetitions and filler words.
- Copy paths, links, commands, code, @mentions and bracketed markers such as [Image #1] exactly.
- The last messages are there only to understand "it", "that one" or "the other". Do not summarize them.
- No em dashes and no en dashes.

${STYLES[style]}${glossary === '' ? '' : `\n\nNotes to spell names and words right. Use them for nothing else:\n${glossary}`}`

export function request(
  draft: string,
  messages: readonly { role: string; text: string }[],
): string {
  const context = messages
    .filter(({ text }) => text.trim() !== '')
    .slice(-6)
    .map(
      ({ role, text }) =>
        `${role === 'user' ? 'Me' : 'Claude'}: ${text.trim().slice(0, 700)}`,
    )
    .join('\n\n')

  return `${context === '' ? '' : `<last_messages>\n${context}\n</last_messages>\n\n`}<draft>\n${draft}\n</draft>\n\nRewrite the draft.`
}

/** Cleans the answer, and puts back the attachment markers it forgot. */
export function tidy(answer: string, draft: string): string {
  const text = answer
    .trim()
    .replace(/^<draft>\s*|\s*<\/draft>$/g, '')
    .replace(/^[\u2014\u2013]\s*/gm, '- ')
    .replace(/[ \u00a0]+[\u2014\u2013][ \u00a0]+/g, ', ')
    .trim()
  const forgotten = (draft.match(/\[[^\]\n]*#\d+[^\]\n]*\]/g) ?? []).filter(
    marker => !text.includes(marker),
  )

  return [text, ...forgotten].join('\n')
}

/** From a file of notes, the lines about vocabulary, or else its beginning. */
export function glossaryOf(notes: string): string {
  const lines = notes
    .split('\n')
    .filter(line => /glossary|vocabulary|lexi(con|que)|glossaire/i.test(line))

  return (lines.length > 0 ? lines.join('\n') : notes).trim().slice(0, 3000)
}
