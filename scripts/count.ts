// Draws every animation there is, and counts the ones that differ.
// node --experimental-strip-types --import ./scripts/resolve.mjs scripts/count.ts
import { createHash } from 'node:crypto'

import { ALL } from '../hooks/scenes'
import { render } from '../hooks/stage'
import { countAll, hatsFor, lookOf, skiesFor } from '../hooks/wardrobe'

const seen = new Set<string>()
let heaviest = 0

for (const scene of ALL) {
  for (const hat of hatsFor(scene)) {
    for (const sky of skiesFor(scene)) {
      const svg = render(scene, 34, lookOf(hat, sky))

      if (/undefined|NaN/.test(svg)) {
        throw new Error(`Broken drawing: ${scene.en}, ${hat}, ${sky}`)
      }

      heaviest = Math.max(heaviest, svg.length)
      seen.add(createHash('sha1').update(svg).digest('base64'))
    }
  }
}

console.log(`${ALL.length} scenes, ${countAll(ALL)} animations, ${seen.size} different drawings, heaviest ${heaviest} characters`)
