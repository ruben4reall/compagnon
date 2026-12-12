// The thin lines and the rings: progress, context, plan usage.
// All in percentages, so they stretch with the window and never distort.

export const CORAL = '#D97757'
export const AMBER = '#E5A03C'
export const RED = '#D8493C'
export const FROST = '#6FA3CC'
export const GREEN = '#63AC6E'
const TRACK = 'rgba(140,140,140,.24)'

export const levelColor = (percent: number): string =>
  percent >= 85 ? RED : percent >= 70 ? AMBER : CORAL

const share = (part: number) => `${Number((part * 100).toFixed(2))}%`
const clamp = (part: number) => Math.min(1, Math.max(0, part))

/** width: a number of pixels, or undefined to fill the space. */
const line = (height: number, drawing: string, width?: number): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width ?? '100%'}" height="${height}">${drawing}</svg>`

const bar = (x: number, part: number, color: string, height = 4) =>
  `<rect x="${share(x)}" width="${share(part)}" height="${height}" rx="${height / 2}" fill="${color}"/>`

/** A bit of line that goes by, over and over. */
const passing = (part: number) =>
  `<rect x="-${share(part)}" width="${share(part)}" height="4" rx="2" fill="${CORAL}"><animate attributeName="x" from="-${share(part)}" to="105%" dur="1.7s" repeatCount="indefinite"/></rect>`

const opening = (x: number, part: number, drawing: string) =>
  `<clipPath id="c">${bar(x, part, CORAL)}</clipPath><g clip-path="url(#c)"><svg x="${share(x)}" width="${share(part)}" height="4">${drawing}</svg></g>`

export const gauge = (part: number, color: string, width?: number): string =>
  line(
    4,
    bar(0, 1, TRACK) + (part > 0 ? bar(0, clamp(part), color) : ''),
    width,
  )

/** At work, for no one knows how long. */
export const busy = (width?: number): string =>
  line(4, bar(0, 1, TRACK) + opening(0, 1, passing(0.35)), width)

/** One piece per step: done, under way, to come. */
export function stepLine(
  states: readonly ('todo' | 'doing' | 'done')[],
  width?: number,
): string {
  const pitch = 1 / states.length
  const gap = Math.min(0.012, pitch * 0.2)

  return line(
    4,
    states
      .map((state, i) => {
        const x = i * pitch
        const part = pitch - (i === states.length - 1 ? 0 : gap)

        return state === 'doing'
          ? bar(x, part, TRACK) + opening(x, part, passing(0.6))
          : bar(x, part, state === 'done' ? CORAL : TRACK)
      })
      .join(''),
    width,
  )
}

/** The little ring that fills up, next to a percentage. */
export function ring(part: number, color: string): string {
  const filled = clamp(part) * 100
  const circle = (stroke: string, rest = '') =>
    `<circle cx="7" cy="7" r="5.5" fill="none" stroke="${stroke}" stroke-width="2.4"${rest}/>`

  return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14">${circle('rgba(140,140,140,.38)')}${
    filled > 0
      ? circle(
          color,
          ` pathLength="100" stroke-dasharray="${filled.toFixed(1)} 100" transform="rotate(-90 7 7)"`,
        )
      : ''
  }</svg>`
}

/** Several pieces end to end, each in its own color. */
export function stack(
  pieces: readonly { part: number; color: string }[],
  width?: number,
): string {
  let x = 0

  return line(
    8,
    `<clipPath id="c">${bar(0, 1, TRACK, 8)}</clipPath><g clip-path="url(#c)"><rect width="100%" height="8" fill="${TRACK}"/>${pieces
      .map(({ part, color }) => {
        const piece = `<rect x="${share(x)}" width="${share(Math.max(0.003, part))}" height="8" fill="${color}"/>`
        x += part

        return piece
      })
      .join('')}</g>`,
    width,
  )
}

/** One stick per message; the last one in color. */
export function sticks(values: readonly number[], width?: number): string {
  const top = Math.max(...values, 1)
  const pitch = 1 / Math.max(12, values.length)

  return line(
    44,
    values
      .map((value, i) => {
        const h = Math.max(3, (value / top) * 44)

        return `<rect x="${share(i * pitch)}" y="${(44 - h).toFixed(1)}" width="${share(pitch * 0.72)}" height="${h.toFixed(1)}" rx="2" fill="${i === values.length - 1 ? CORAL : 'rgba(140,140,140,.45)'}"/>`
      })
      .join(''),
    width,
  )
}
