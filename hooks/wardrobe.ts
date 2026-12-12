// The same scene never looks the same twice: 26 hats and 15 skies.
import { hatTop } from './stage'
import type { Look, Prop, Scene } from './stage'

type Words = { en: string; fr: string }

/** Completes "with …". */
export const HATS: Readonly<Record<string, Words>> = {
  beanie: { en: 'a beanie', fr: 'un bonnet' },
  hardhat: { en: 'a hard hat', fr: 'un casque de chantier' },
  detective: { en: 'a detective hat', fr: 'une casquette de détective' },
  crown: { en: 'a crown', fr: 'une couronne' },
  turban: { en: 'a turban', fr: 'un turban' },
  headphones: { en: 'headphones', fr: 'un casque audio' },
  tophat: { en: 'a top hat', fr: 'un haut-de-forme' },
  straw: { en: 'a straw hat', fr: 'un chapeau de paille' },
  chef: { en: 'a chef’s hat', fr: 'une toque' },
  wizard: { en: 'a wizard hat', fr: 'un chapeau de sorcier' },
  cowboy: { en: 'a cowboy hat', fr: 'un chapeau de cow-boy' },
  party: { en: 'a party hat', fr: 'un chapeau de fête' },
  beret: { en: 'a beret', fr: 'un béret' },
  bow: { en: 'a bow', fr: 'un nœud' },
  flower: { en: 'a flower', fr: 'une fleur' },
  antennae: { en: 'antennae', fr: 'des antennes' },
  pirate: { en: 'a pirate hat', fr: 'un chapeau de pirate' },
  viking: { en: 'a Viking helmet', fr: 'un casque de viking' },
  halo: { en: 'a halo', fr: 'une auréole' },
  graduate: { en: 'a graduation cap', fr: 'une coiffe de diplômé' },
  cap: { en: 'a cap', fr: 'une casquette' },
  sprout: { en: 'a sprout', fr: 'une jeune pousse' },
  cat: { en: 'cat ears', fr: 'des oreilles de chat' },
  santa: { en: 'a Santa hat', fr: 'un bonnet de Noël' },
  propeller: { en: 'a propeller cap', fr: 'une casquette à hélice' },
  knight: { en: 'a knight’s helmet', fr: 'un casque de chevalier' },
}

/** Drawn behind everything, and kept light: the scene comes first. */
export const SKIES: Readonly<Record<string, Words & { props: readonly Prop[] }>> = {
  night: { en: 'at night', fr: 'de nuit', props: ['moon 30 0 faint', 'speck 4 2 blink 2.7', 'speck 13 0 blink 2.3 0.8', 'speck 20 3 blink 1.9 1.2', 'speck 26 1 blink 3.1 0.4', 'speck 8 4 blink 2.9 2'] },
  clouds: { en: 'under the clouds', fr: 'sous les nuages', props: ['mist 2 2 drift 6', 'mist 22 0 drift 7 2', 'mist 13 5 drift 8 4'] },
  rain: { en: 'in the rain', fr: 'sous la pluie', props: ['drop 3 0 rain 1', 'drop 9 0 rain 1.1 0.4', 'drop 15 0 rain 0.9 0.2', 'drop 21 0 rain 1.2 0.7', 'drop 27 0 rain 1 0.5', 'drop 33 0 rain 1.1 0.9'] },
  snow: { en: 'in the snow', fr: 'sous la neige', props: ['snow 2 0 fall 3.6', 'snow 8 0 fall 4.2 1.4', 'snow 14 0 fall 3.2 2.2', 'snow 19 0 fall 4 0.7', 'snow 25 0 fall 3.4 1.9', 'snow 30 0 fall 4.4 2.9', 'snow 34 0 fall 3.8 0.3'] },
  hills: { en: 'in the hills', fr: 'dans les collines', props: ['hills 0 _'] },
  city: { en: 'in the city', fr: 'en ville', props: ['skyline 0 _'] },
  autumn: { en: 'among the falling leaves', fr: 'sous les feuilles mortes', props: ['leafO 4 0 fall 4', 'leafR 12 0 fall 4.6 1.6', 'leafO 19 0 fall 3.8 2.6', 'leafR 26 0 fall 4.4 0.8', 'leafO 32 0 fall 4.2 3.2'] },
  petals: { en: 'among the petals', fr: 'sous les pétales', props: ['petal 3 0 fall 4.4', 'petal 10 0 fall 3.8 1.2', 'petal 17 0 fall 4.8 2.8', 'petal 23 0 fall 4 0.6', 'petal 28 0 fall 4.6 2', 'petal 33 0 fall 4.2 3.4'] },
  fireflies: { en: 'among the fireflies', fr: 'parmi les lucioles', props: ['firefly 2 4 patrol 7', 'firefly 18 2 patrol 6 2', 'firefly 22 10 patrol 8 4', 'firefly 6 1 blink 1.8', 'firefly 33 6 blink 2.3 1'] },
  rainbow: { en: 'under a rainbow', fr: 'sous un arc-en-ciel', props: ['rainbow 15 0 faint'] },
  aurora: { en: 'under the northern lights', fr: 'sous une aurore boréale', props: ['aurora 4 0 pulse 4'] },
  lanterns: { en: 'under the lanterns', fr: 'sous les lampions', props: ['string 0 0 faint', 'lantern 4 3 sway 3', 'lantern 16 3 sway 3 1', 'lantern 28 3 sway 3 2'] },
  sunny: { en: 'in the sun', fr: 'au soleil', props: ['sun 29 -4 faint', 'mist 4 1 drift 7'] },
  deep: { en: 'under the sea', fr: 'sous la mer', props: ['bubble2 3 12 rise 3.4', 'bubble2 11 9 rise 4 1.4', 'bubble 19 11 rise 3.8 2.4', 'bubble2 26 12 rise 3.2 0.8', 'bubble 32 10 rise 4.2 1.9'] },
  comets: { en: 'under the shooting stars', fr: 'sous les étoiles filantes', props: ['speck 34 0 comet 5', 'speck 24 0 comet 6 2.4', 'speck 14 0 comet 5.6 4', 'speck 5 3 blink 2.4', 'speck 28 7 blink 2.8 1'] },
}

/** undefined stands for "no hat" and "clear sky". */
type Choice = string | undefined

/** The hats a scene can wear: none of ours if it has its own, or no headroom. */
export const hatsFor = (scene: Scene): readonly Choice[] =>
  scene.hat !== undefined || scene.front?.some(one => one.startsWith('box ') || one.startsWith('plates '))
    ? [undefined]
    : [
        undefined,
        ...Object.keys(HATS).filter(hat => (scene.y ?? 7) + hatTop(hat) >= 0),
      ]

/** The skies a scene can have: clear only, if it has its own setting. */
export const skiesFor = (scene: Scene): readonly Choice[] =>
  scene.behind === undefined ? [undefined, ...Object.keys(SKIES)] : [undefined]

export const lookOf = (hat: Choice, sky: Choice): Look => ({
  ...(hat !== undefined && { hat }),
  ...(sky !== undefined && { sky: SKIES[sky]?.props ?? [] }),
})

/** How many different animations exist: each scene, hat by hat, sky by sky. */
export const countAll = (scenes: readonly Scene[]): number =>
  scenes.reduce(
    (sum, scene) => sum + hatsFor(scene).length * skiesFor(scene).length,
    0,
  )
