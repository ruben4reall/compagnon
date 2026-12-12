// Every scene, sorted by what Claude is doing. One line each: add yours.
import type { Scene } from './stage'

const STARS = [
  'star|glint 25 1 dash 2.6 0.3',
  'glintC|speck 24 9 dash 3.1 1.4',
  'glint|speck 25 12 dash 2.3 2',
]
const ZZZ = ['z 19 6 rise 3.2', 'Z 22 3 rise 3.2 1.6']
const STEAM = (x: number, y: number) => [
  `steam ${x} ${y} rise 2 0.4`,
  `steam ${x + 3} ${y} rise 2.4 1.4`,
]
const CONFETTI = [
  'confettiR 18 0 fall 2.6 0.2',
  'confettiY 22 0 fall 2.2 1.1',
  'confettiB 26 0 fall 2.9 0.7',
  'confettiV 30 0 fall 2.4 1.8',
  'confettiM 33 0 fall 2.7 1.3',
  'confettiY 3 0 fall 2.8 0.9',
  'confettiB 10 0 fall 2.5 2',
]
const SNOW = [
  'flake 20 0 fall 4 0.5',
  'snow 25 0 fall 3.2 1.7',
  'flake 30 0 fall 4.4 2.6',
  'snow 34 0 fall 3 0.9',
  'snow 4 0 fall 3.6 2.1',
  'snow 17 0 fall 3.4 2.9',
]
const SMOKE = (x: number, y: number) => [
  `smoke ${x} ${y} rise 2.2 0.2`,
  `smoke ${x + 1} ${y} rise 2.2 1.3`,
]

/** It makes a list. */
const list: Scene[] = [
  { en: 'Unrolls an endless list', fr: 'Déroule une liste sans fin', eyes: 'right', arms: 'raise', props: ['list 23 2 unroll 6', 'glint 19 3 blink 1.4'] },
  { en: 'Ticks off a checklist', fr: 'Coche sa liste', eyes: 'low', arms: 'write', props: ['clipboard 22 _', 'led 24 8 place1', 'led 24 10 place2', 'led 24 12 place3', 'led 24 14 place4', 'pencil 26 4 patrol 3'] },
  { en: 'Lays out index cards', fr: 'Aligne ses fiches', eyes: 'right', arms: 'alternate', props: ['cardR 18 10 place1', 'cardB 24 10 place2', 'cardV 30 10 place3', 'cardY 24 3 place4'] },
  { en: 'Hands out sheets', fr: 'Distribue des feuilles', eyes: 'right', arms: 'alternate', props: ['paper 18 8 dash 2', 'paper 18 4 dash 2.4 0.8', 'paper 18 11 dash 2.2 1.5'] },
  { en: 'Takes stock of the shelves', fr: 'Fait l’inventaire', eyes: 'searching', arms: 'write', props: ['shelf 23 _', 'marbleR 25 10 place1', 'marbleB 30 10 place2', 'marbleY 27 13 place3', 'marbleR 32 13 place4'] },
]

/** It opens a file. */
const read: Scene[] = [
  { en: 'Devours a thick book', fr: 'Dévore un gros livre', eyes: 'reading', arms: 'up', front: ['book 1.5 5'], props: ['page 18 6 dash 3', 'page 18 3 dash 3.4 1.6'] },
  { en: 'Works through a pile of books', fr: 'Avale sa pile de livres', eyes: 'reading', front: ['book 1.5 5'], props: ['books 23 _'] },
  { en: 'Reads the paper', fr: 'Lit le journal', eyes: 'up', front: ['newspaper 1 4'], props: ['cup 24 _', ...STEAM(25, 8)] },
  { en: 'Unrolls a parchment', fr: 'Déroule un parchemin', eyes: 'right', arms: 'raise', props: ['parchment 21 8 grow 6', 'glint 32 3 blink 1.3'] },
  { en: 'Studies a map', fr: 'Étudie une carte', eyes: 'searching', arms: 'reach', props: ['map 21 9', 'mark 30 10 blink 1.1'] },
  { en: 'Reads by candlelight', fr: 'Lit à la bougie', eyes: 'reading', front: ['book 1.5 5'], behind: ['moon 30 1'], props: ['candle 22 _', 'flame1|flame2 22 9'] },
  { en: 'Watches an old film', fr: 'Regarde un vieux film', eyes: 'right', legs: 'none', y: 9, props: ['screen 22 _', 'film1|film2 25 9'] },
  { en: 'Reads between two piles', fr: 'Lit entre deux piles', eyes: 'reading', x: 10, front: ['book 1.5 5'], behind: ['books 0 _', 'books 26 _'] },
]

/** It creates or edits a file. */
const write: Scene[] = [
  { en: 'Types on a laptop', fr: 'Tape sur son ordi', eyes: 'low', arms: 'type', props: ['laptop 18 _', ...STARS] },
  { en: 'Codes on the big screen', fr: 'Code sur grand écran', eyes: 'right', arms: 'type', props: ['monitor 22 _', 'cursor 30 11 blink', 'glint 18 1 blink 1.4'] },
  { en: 'Knits a scarf', fr: 'Tricote une écharpe', eyes: 'down', arms: 'type', front: ['needles 4 3 shake 0.5', 'wool 4 7'], props: ['yarn 22 _ stroll 3', 'wool 24 4 float 3'] },
  { en: 'Takes notes', fr: 'Prend des notes', eyes: 'low', arms: 'write', props: ['sheet 21 _', 'ink2 23 8 write 4', 'ink1 23 10 write 4 1', 'ink2 23 12 write 4 2', 'pencil 25 4 stroll 2'] },
]

/** It repairs something. */
const fix: Scene[] = [
  { en: 'Welds a beam', fr: 'Soude une poutre', eyes: 'open', arms: 'reach', hat: 'mask', props: ['beam 20 _', 'spark 19 9 blink 0.4', 'speck 21 8 rise 1 0.2', 'speck 23 9 rise 1.3 0.7', 'speck 18 8 rise 0.9 0.5'] },
  { en: 'Tightens a bolt', fr: 'Serre un boulon', eyes: 'low', arms: 'swing', hand: 'wrench', props: ['nut1|nut2 22 8'] },
  { en: 'Catches a bug', fr: 'Attrape un bug', eyes: 'right', body: 'bounce', arms: 'wave', hand: 'net', props: ['bug1|bug2 21 11 patrol 4'] },
  { en: 'Puts on a plaster', fr: 'Colle un pansement', eyes: 'low', arms: 'reach', props: ['cracked 22 _', 'plaster 24 11 lower'] },
  { en: 'Repairs a car', fr: 'Répare une voiture', eyes: 'low', arms: 'swing', hand: 'wrench', props: ['car 19 _', 'smoke 30 5 rise 2', 'smoke 31 5 rise 2.4 1', 'spark 18 8 blink 0.9'] },
  { en: 'Stops a leak', fr: 'Répare une fuite', eyes: 'low', arms: 'swing', hand: 'wrench', props: ['pipe 21 7', 'drip 24 13 drip 0.8', 'drip 29 13 drip 1 0.4', 'drip 33 13 drip 0.9 0.6'] },
  { en: 'Nurses a robot', fr: 'Soigne son robot', eyes: 'right', arms: 'reach', front: ['stethoscope 4 4'], props: ['robot 22 _', 'plaster 24 6', 'smallheart 29 2 rise 2.4'] },
  { en: 'Sprays the bugs away', fr: 'Chasse les bugs', eyes: 'right', arms: 'reach', hand: 'spray', props: ['speck 21 3 dash 1.2', 'speck 22 5 dash 1.4 0.5', 'speck 21 7 dash 1.1 0.8', 'bug1|bug2 20 11 dash 3.4'] },
  { en: 'Talks to its rubber duck', fr: 'Parle à son canard en plastique', eyes: 'right', arms: 'spread', props: ['duck 25 _ float 2.4', 'dots 19 6 blink 1'] },
]

/** It looks through the project. */
const search: Scene[] = [
  { en: 'Digs through the archives', fr: 'Fouille les archives', eyes: 'right', arms: 'type', props: ['cabinet 23 _', 'folder 18 6 rise 2.2', 'folder 19 8 rise 2.6 1.3'] },
  { en: 'Searches with a magnifier', fr: 'Cherche à la loupe', eyes: 'right', arms: 'reach', props: ['magnifier 19 5 patrol', 'speck 25 16', 'speck 30 15', 'speck 34 16'] },
  { en: 'Follows the clues', fr: 'Mène l’enquête', eyes: 'searching', hat: 'detective', props: ['footprint 19 11 place1', 'footprint 24 11 place2', 'footprint 29 11 place3', 'footprint 33 11 place4'] },
  { en: 'Digs a hole', fr: 'Creuse un trou', eyes: 'low', arms: 'swing', hand: 'shovel', props: ['soil 23 _', 'sawdust 21 10 toss 1 0.3', 'diamond 26 9 appear 5'] },
  { en: 'Explores in the dark', fr: 'Explore dans le noir', eyes: 'wide', arms: 'reach', props: ['lightbeam 22 6 pulse 2', 'flashlight 17 9', 'darkeyes 27 9 blink 2.6'] },
  { en: 'Finds treasure', fr: 'Trouve un trésor', eyes: 'wide', arms: 'cheer', props: ['chest 21 _', 'coin 23 8 rise 1.8', 'coin 27 8 rise 2.1 0.8', 'coin 30 8 rise 1.6 1.2'] },
  { en: 'Chases butterflies', fr: 'Chasse les papillons', eyes: 'right', body: 'bounce', arms: 'wave', hand: 'net', props: ['butterfly1|butterfly2 26 4 patrol 4'] },
  { en: 'Looks through binoculars', fr: 'Regarde aux jumelles', body: 'sway', arms: 'up', front: ['binoculars 4 2'], props: ['tree 30 _', 'butterfly1|butterfly2 21 3 patrol 4'] },
  { en: 'Sweeps with a metal detector', fr: 'Passe le détecteur de métaux', eyes: 'low', arms: 'reach', props: ['coin 28 15 blink 1.4', 'detector 17 9 slide 1.6', 'glint 29 10 blink 0.7'] },
]

/** It looks things up online. */
const web: Scene[] = [
  { en: 'Scans the stars', fr: 'Scrute les étoiles', eyes: 'squint', props: ['telescope 18 _', 'planet 25 0 float 4', 'speck 33 9 blink 1.2', 'speck 21 2 blink 1.7'] },
  { en: 'Follows a compass', fr: 'Suit sa boussole', eyes: 'right', body: 'sway', props: ['compass 22 _', 'needle 24 9 spin 3.2'] },
  { en: 'Goes fishing', fr: 'Pêche à la ligne', eyes: 'low', props: ['rod_ 17 4', 'thread 25 5', 'water 16 14', 'fish 24 8 hop 2.4'] },
  { en: 'Watches the radar', fr: 'Surveille le radar', eyes: 'right', props: ['radar 22 _', 'sweep 27 7 pulse 0.8', 'bubble2 25 9 blink 1.6', 'bubble2 30 12 blink 1.6 0.8'] },
  { en: 'Spins the globe', fr: 'Fait tourner le globe', eyes: 'right', arms: 'wave', props: ['globe1|globe2 22 _'] },
  { en: 'Asks the crystal ball', fr: 'Consulte sa boule de cristal', eyes: 'squint', arms: 'spread', hat: 'turban', props: ['crystal 22 _', 'glint 25 3 blink 0.9', 'glint 31 5 blink 1.3 0.5', 'glint 20 5 blink 1.1 0.8'] },
  { en: 'Points the dish at the sky', fr: 'Oriente sa parabole', eyes: 'up', arms: 'reach', props: ['dish 21 _', 'signal 30 0 blink 1'] },
]

/** It checks that things work. */
const test: Scene[] = [
  { en: 'Looks through a microscope', fr: 'Regarde au microscope', eyes: 'squint', arms: 'reach', props: ['microscope 19 _', 'bubble 29 3 float 2', 'bubble2 31 10 float 2.6 1', 'bubble 33 7 float 3 2'] },
  { en: 'Mixes potions', fr: 'Mélange des potions', eyes: 'happy', arms: 'alternate', props: ['flask1 20 _', 'flask2 28 _', 'bubble 21 5 rise 1.8', 'bubble 29 6 rise 2.2 1', 'bubble2 22 6 rise 2 1.4'] },
  { en: 'Crash-tests a car', fr: 'Fait un crash-test', eyes: 'wide', arms: 'cheer', behind: ['car 15 _ crash 3.4'], props: ['bumper 32 _', 'spark 29 7 blink 1.1'] },
  { en: 'Waits for the green light', fr: 'Guette le feu vert', eyes: 'right', props: ['traffic 24 _', 'lampR 25 5 phase1', 'lampY 25 8 phase2', 'lampV 25 11 phase3'] },
  { en: 'Listens to its patient', fr: 'Ausculte son patient', eyes: 'right', arms: 'reach', front: ['stethoscope 4 4'], props: ['robot 22 _', 'heart 25 9 pulse 0.8'] },
  { en: 'Inspects a diamond', fr: 'Inspecte un diamant', eyes: 'squint', arms: 'reach', props: ['diamond 24 13', 'magnifier 20 6 patrol 4', 'glint 31 10 blink 0.9'] },
  { en: 'Shakes it to be sure', fr: 'Secoue pour voir si ça tient', eyes: 'squint', arms: 'push', props: ['box 22 12', 'box 23 7 shake 0.4', 'box 22 2 shake 0.3 0.1'] },
]

/** It builds or compiles. */
const build: Scene[] = [
  { en: 'Hammers nails', fr: 'Plante des clous', eyes: 'low', arms: 'swing', hand: 'hammer', props: ['plank 20 _', 'nail 22 10', 'nail 28 10', 'spark 16 7 blink 0.9 0.2'] },
  { en: 'Builds a wall', fr: 'Monte un mur', eyes: 'right', arms: 'write', hand: 'trowel', props: ['bricks1 22 15', 'bricks2 22 13 place1', 'bricks1 22 11 place2', 'bricks2 22 9 place3', 'bricks1 22 7 place4'] },
  { en: 'Runs the crane', fr: 'Conduit une grue', eyes: 'up', arms: 'type', hat: 'hardhat', props: ['crane 21 _', 'hook 23 3 hoist'] },
  { en: 'Saws a plank', fr: 'Scie une planche', eyes: 'low', arms: 'write', props: ['plank 21 _', 'saw 18 10 slide', 'sawdust 25 13 drip 0.8', 'sawdust 28 13 drip 0.9 0.4'] },
  { en: 'Stacks cubes', fr: 'Empile des cubes', eyes: 'up', arms: 'alternate', props: ['cube1 23 14 place1', 'cube2 24 11 place2', 'cube3 23 8 place3', 'cube4 24 5 place4'] },
  { en: 'Prints in 3D', fr: 'Imprime en 3D', eyes: 'right', arms: 'up', props: ['printer 21 _', 'figurine 25 11 grow 6', 'nozzle 23 8 stroll 1.6'] },
  { en: 'Forges at the anvil', fr: 'Forge sur l’enclume', eyes: 'low', arms: 'swing', hand: 'hammer', props: ['anvil 20 _', 'ingot 22 9 pulse 0.9', 'spark 19 5 blink 0.9 0.2', 'spark 28 5 blink 0.9 0.5'] },
]

/** It installs something. */
const install: Scene[] = [
  { en: 'Plugs in a cable', fr: 'Branche un câble', eyes: 'low', arms: 'push', props: ['socket 28 10', 'plug 22 10 stroll 1.8', 'spark 26 7 blink 0.9'] },
  { en: 'Unpacks a box', fr: 'Déballe un carton', eyes: 'wide', arms: 'cheer', props: ['teddy 24 4 peek 3.2', 'openbox 20 _'] },
  { en: 'Puts up a shelf', fr: 'Monte un meuble', eyes: 'low', arms: 'swing', hand: 'screwdriver', props: ['shelf 22 _ grow 6', 'spark 19 8 blink 0.9'] },
]

/** It runs any other command. */
const run: Scene[] = [
  { en: 'Fires up the terminal', fr: 'Lance le terminal', eyes: 'right', arms: 'type', props: ['terminal 21 _', 'cursor 25 13 blink 0.8'] },
  { en: 'Presses the red button', fr: 'Appuie sur le bouton rouge', eyes: 'wide', arms: 'swing', props: ['button|buttondown 19 _', 'glint 31 3 blink 0.8', 'glint 32 11 blink 0.8 0.4'] },
  { en: 'Oils the gears', fr: 'Graisse les engrenages', eyes: 'right', arms: 'write', props: ['gear1|gear2 20 _', 'cog1|cog2 30 5', 'cog2|cog1 30 12'] },
  { en: 'Wakes a robot', fr: 'Réveille son robot', eyes: 'right', arms: 'wave', props: ['robot 22 _ sway 1'] },
  { en: 'Flies a drone', fr: 'Pilote un drone', eyes: 'up', arms: 'type', front: ['gamepad 4 6'], props: ['drone|drone2 22 4 patrol 4'] },
  { en: 'Pulls the big lever', fr: 'Tire le grand levier', eyes: 'right', arms: 'swing', props: ['lever1|lever2 19 _', 'bulb 29 5 blink 1.6 0.4'] },
  { en: 'Watches the oven', fr: 'Surveille le four', eyes: 'right', props: ['oven 21 _', 'smallpizza 23 11 inflate 6', ...STEAM(26, 3)] },
  { en: 'Runs in a wheel', fr: 'Court dans sa roue', x: 10, y: 6, eyes: 'right', body: 'bounce', legs: 'walk', arms: 'alternate', behind: ['wheel 9 0', 'rays 14 5 spin 0.8'] },
  { en: 'Drives a little train', fr: 'Conduit un petit train', body: 'cross', y: 1, eyes: 'right', arms: 'raise', legs: 'none', front: ['train 2 7', 'smoke 8 2 rise 1.4', 'smoke 8 2 rise 1.4 0.7'], behind: ['tree 27 4', 'cloud 5 0 drift 5', 'rail 0 16', 'rail 18 16'] },
]

/** It publishes or deploys. */
const ship: Scene[] = [
  { en: 'Launches a rocket', fr: 'Fait décoller une fusée', eyes: 'up', arms: 'cheer', props: ['rocket 25 8 liftoff', 'fire1|fire2 27 17 liftoff', 'smoke 22 13 pulse 0.6', 'smoke 29 13 pulse 0.7'] },
  { en: 'Packs the parcels', fr: 'Emballe les colis', eyes: 'low', arms: 'type', behind: ['belt 18 14', 'box 16 9 roll 4', 'box 16 9 roll 4 2'] },
  { en: 'Throws a paper plane', fr: 'Lance un avion en papier', eyes: 'up', arms: 'wave', behind: ['cloud 23 1 drift 5'], props: ['plane 18 7 flyaway 2.4'] },
  { en: 'Sends off a cargo ship', fr: 'Fait partir le cargo', eyes: 'happy', arms: 'wave', props: ['cargo 17 5 float 3', 'water 16 14 drift 2.4'] },
  { en: 'Raises the curtain', fr: 'Lève le rideau', eyes: 'happy', arms: 'spread', props: ['star 24 6 pulse 1', 'curtain 18 3 openL 5', 'curtain 27 3 openR 5', 'rod 18 2'] },
  { en: 'Rings the launch bell', fr: 'Sonne la cloche du départ', eyes: 'up', arms: 'raise', props: ['bell 24 4 sway 0.6', 'ring 20 4 blink 0.5', 'ring 33 4 blink 0.5 0.25'] },
]

/** It commits or keeps something. */
const save: Scene[] = [
  { en: 'Locks it in the safe', fr: 'Range au coffre-fort', eyes: 'low', arms: 'reach', props: ['safe 21 _', 'dial 25 9 spin 1.6'] },
  { en: 'Stamps the paperwork', fr: 'Tamponne le dossier', eyes: 'low', arms: 'swing', hand: 'stamp', props: ['sheet 19 _', 'ink1 21 8', 'seal 25 10 appear 3'] },
  { en: 'Files the folder away', fr: 'Classe le dossier', eyes: 'right', arms: 'push', props: ['cabinet 24 _', 'folder 17 8 stroll 2.6'] },
  { en: 'Buries its treasure', fr: 'Enterre son trésor', eyes: 'low', arms: 'swing', hand: 'shovel', props: ['chest 22 8', 'soil 21 _', 'soil 24 _', 'sawdust 20 9 toss 1.2'] },
]

/** It deletes or tidies. */
const clean: Scene[] = [
  { en: 'Follows its robot vacuum', fr: 'Suit son robot aspirateur', eyes: 'right', body: 'sway', props: ['speck 20 16', 'speck 25 16', 'robovac 18 _ patrol 5', 'speck 32 16', 'speck 35 16'] },
  { en: 'Aims for the bin', fr: 'Vise la corbeille', eyes: 'right', arms: 'wave', props: ['ball 13 5 toss 1.5', 'ball 13 5 toss 1.5 0.75', 'bin 27 _'] },
  { en: 'Shreds the old papers', fr: 'Passe à la déchiqueteuse', eyes: 'right', arms: 'push', props: ['shredder 22 _', 'strip 24 12 drip 0.8', 'strip 27 12 drip 0.9 0.3', 'strip 30 12 drip 1 0.6'] },
  { en: 'Washes the window', fr: 'Lave la vitre', eyes: 'right', arms: 'write', props: ['window 21 _', 'sponge 23 8 patrol 3', 'foam 30 12 blink 2', 'foam 24 13 blink 2.4 1'] },
  { en: 'Takes a bubble bath', fr: 'Prend un bain moussant', x: 9, y: 4, legs: 'none', eyes: 'happy', props: ['bath 7 _', 'suds 8 10', 'bubble 4 6 rise 3', 'bubble 28 7 rise 3.4 1.4', 'bubble2 30 10 rise 2.8 0.7'] },
]

/** It puts things in order. */
const sort: Scene[] = [
  { en: 'Tidies the bookcase', fr: 'Range sa bibliothèque', eyes: 'up', arms: 'lift', hand: 'onebook', props: ['bookcase 21 _'] },
  { en: 'Sorts marbles by colour', fr: 'Trie ses billes par couleur', eyes: 'up', arms: 'alternate', props: ['marbleR 21 1 plop 2', 'marbleB 26 1 plop 2.4 0.8', 'marbleY 31 1 plop 2.2 1.5', 'jars 20 _'] },
  { en: 'Sorts the mail', fr: 'Trie le courrier', eyes: 'right', arms: 'alternate', props: ['pigeonholes 22 _', 'letter 15 2 stroll 2'] },
  { en: 'Lines things up by size', fr: 'Range du plus petit au plus grand', eyes: 'right', arms: 'reach', props: ['barR 20 _ place1', 'barV 24 _ place2', 'barB 28 _ place3', 'barY 32 _ place4'] },
]

/** It moves, copies or renames. */
const move: Scene[] = [
  { en: 'Loads the moving van', fr: 'Charge le camion', eyes: 'right', arms: 'up', props: ['truck 19 _', 'box 19 3 lower 3'] },
  { en: 'Pushes a trolley', fr: 'Pousse un chariot', body: 'cross', legs: 'walk', arms: 'push', eyes: 'right', front: ['trolley 17 1'], behind: ['ground 0 16'] },
  { en: 'Photocopies itself', fr: 'Se photocopie', eyes: 'wide', arms: 'reach', props: ['copy 23 2 peek 3', 'copier 22 _'] },
  { en: 'Carries it all on its head', fr: 'Porte tout sur la tête', body: 'pace', legs: 'walk', arms: 'up', eyes: 'happy', front: ['box 4 -5'] },
]

/** It brings something in. */
const download: Scene[] = [
  { en: 'Catches a parachute drop', fr: 'Réceptionne un parachutage', eyes: 'up', arms: 'cheer', props: ['parachute 21 7 land 5'] },
  { en: 'Draws water from the well', fr: 'Puise au puits', eyes: 'low', arms: 'alternate', props: ['thread 27 2', 'pail 25 3 hoist 5', 'well 21 _'] },
  { en: 'Catches falling stars', fr: 'Attrape les étoiles filantes', eyes: 'up', arms: 'wave', hand: 'net', props: ['star 21 0 fall 2.6', 'glint 28 0 fall 3 1.2', 'star 31 0 fall 3.2 2'] },
]

/** It sends something out. */
const send: Scene[] = [
  { en: 'Posts a letter', fr: 'Poste une lettre', eyes: 'right', arms: 'reach', props: ['letter 17 7 stroll 2.4', 'mailbox 26 _'] },
  { en: 'Sends a carrier pigeon', fr: 'Envoie un pigeon voyageur', eyes: 'up', arms: 'raise', props: ['pigeon1|pigeon2 18 8 flyaway 3'] },
  { en: 'Sends a message in a bottle', fr: 'Jette une bouteille à la mer', eyes: 'happy', arms: 'wave', props: ['bottlenote 22 11 float 2', 'water 17 14 drift 2.4'] },
]

/** It works on how things look. */
const design: Scene[] = [
  { en: 'Paints a canvas', fr: 'Peint un tableau', eyes: 'right', arms: 'write', hand: 'brush', props: ['easel 23 _', 'confettiR 20 4 rise 2.4', 'confettiB 21 8 rise 2.8 1.2'] },
  { en: 'Mixes its colours', fr: 'Mélange ses couleurs', eyes: 'low', arms: 'write', hand: 'brush', props: ['palette 22 _', 'marbleR 22 4 rise 2.2', 'marbleB 27 4 rise 2.6 1', 'marbleY 32 5 rise 2.4 1.7'] },
  { en: 'Sprays graffiti', fr: 'Fait un graffiti', eyes: 'right', arms: 'write', hand: 'spray', props: ['wall 21 _', 'tag 24 8 write 4', 'speck 19 3 dash 0.8'] },
  { en: 'Throws a pot', fr: 'Tourne un pot', eyes: 'low', arms: 'reach', props: ['wheelhead 21 _', 'clay1|clay2 23 7'] },
]

/** It takes a screenshot or films. */
const photo: Scene[] = [
  { en: 'Strikes a pose', fr: 'Prend la pose', eyes: 'happy', arms: 'wave', props: ['camera 23 _', 'flash 24 2 blink 2.2'] },
  { en: 'Shoots a scene', fr: 'Tourne une scène', eyes: 'shades', arms: 'raise', props: ['clapper1|clapper2 21 7', 'glint 32 3 blink 1'] },
  { en: 'Hangs its photos to dry', fr: 'Fait sécher ses photos', eyes: 'up', arms: 'raise', props: ['string 0 0', 'cardR 19 3 sway 2', 'cardB 25 3 sway 2.4 0.5', 'cardV 31 3 sway 2.2 1'] },
]

/** It measures or compares. */
const measure: Scene[] = [
  { en: 'Draws a chart', fr: 'Trace un graphique', eyes: 'right', arms: 'reach', props: ['axis 20 4', 'barR 22 11 grow 5', 'barV 25 10 grow 5 0.4', 'barB 28 9 grow 5 0.2', 'barY 31 6 grow 5 0.6'] },
  { en: 'Measures everything', fr: 'Prend les mesures', eyes: 'low', arms: 'write', props: ['ruler 19 12', 'pencil 20 7 patrol 3'] },
  { en: 'Weighs the options', fr: 'Pèse le pour et le contre', eyes: 'searching', arms: 'spread', props: ['scales1|scales2 21 _'] },
  { en: 'Times the lap', fr: 'Chronomètre', eyes: 'right', arms: 'raise', props: ['stopwatch 22 _', 'hands 25 10 spin 2'] },
]

/** It handles access and secrets. */
const secure: Scene[] = [
  { en: 'Stands guard', fr: 'Monte la garde', eyes: 'searching', hat: 'knight', hand: 'spear', front: ['shield -2 3'], props: ['door 24 _'] },
  { en: 'Snaps the padlock shut', fr: 'Ferme le cadenas', eyes: 'low', arms: 'push', props: ['padlock1|padlock2 23 _', 'glint 32 6 blink 1'] },
  { en: 'Tries every key', fr: 'Essaie toutes les clés', eyes: 'squint', arms: 'reach', props: ['door 26 _', 'key 17 8 stroll 1.6'] },
]

/** It talks to another machine. */
const connect: Scene[] = [
  { en: 'Calls through tin cans', fr: 'Téléphone avec deux boîtes', eyes: 'right', arms: 'reach', props: ['mini 28 _', 'can 17 8', 'wire 20 9 float 0.6', 'can 29 8'] },
  { en: 'Wakes the server', fr: 'Réveille le serveur', eyes: 'right', arms: 'type', props: ['server 23 _', 'led 26 5 blink 0.4', 'led 28 9 blink 0.5 0.2', 'led 26 13 blink 0.7'] },
]

/** It works on data. */
const data: Scene[] = [
  { en: 'Stacks up a database', fr: 'Empile la base de données', eyes: 'up', arms: 'alternate', props: ['disk 21 13 place1', 'disk 21 10 place2', 'disk 21 7 place3', 'disk 21 4 place4'] },
  { en: 'Feeds the machine', fr: 'Nourrit la machine', eyes: 'right', arms: 'push', behind: ['cube1 17 9 roll 2', 'cube3 17 9 roll 2 1'], props: ['server 25 _', 'led 28 5 blink 0.4', 'led 30 9 blink 0.6'] },
]

/** It waits for something to finish. */
const wait: Scene[] = [
  { en: 'Watches the hourglass', fr: 'Regarde le sablier', eyes: 'low', body: 'nod', props: ['hourglass1|hourglass2 23 _'] },
  { en: 'Waits for the bus', fr: 'Attend le bus', eyes: 'right', props: ['busstop 19 _', 'snail 14 _ roll 14'] },
  { en: 'Watches the clock', fr: 'Regarde tourner l’horloge', eyes: 'up', body: 'nod', props: ['clock 22 3', 'hands 25 5 spin 4'] },
]

/** It hands work to others. */
const delegate: Scene[] = [
  { en: 'Conducts the orchestra', fr: 'Dirige l’orchestre', eyes: 'closed', body: 'sway', arms: 'wave', hand: 'wand', props: ['stand 21 _', 'notes 30 6 rise 2.4', 'note 31 10 rise 2 1'] },
  { en: 'Briefs its team', fr: 'Briefe son équipe', eyes: 'right', arms: 'raise', props: ['mini 18 _ hop 0.9', 'mini 27 _ hop 0.9 0.4', 'mini 23 5 float 1.4'] },
  { en: 'Sends out the drones', fr: 'Envoie ses drones', eyes: 'up', arms: 'type', front: ['gamepad 4 6'], props: ['drone|drone2 18 1 patrol 3', 'drone2|drone 20 7 patrol 3.6 1', 'drone|drone2 17 12 patrol 3.2 2'] },
]

/** It translates. */
const translate: Scene[] = [
  { en: 'Speaks two languages', fr: 'Parle deux langues', eyes: 'happy', arms: 'spread', props: ['speechA 18 1 blink 2.8', 'speechB 25 8 blink 2.8 1.4'] },
  { en: 'Flips through a dictionary', fr: 'Feuillette le dictionnaire', eyes: 'reading', front: ['book 1.5 5'], props: ['speechB 20 4 float 2', 'speechA 27 8 float 2.4 1'] },
]

/** It explains or documents. */
const explain: Scene[] = [
  { en: 'Fills the blackboard', fr: 'Remplit le tableau noir', eyes: 'right', arms: 'write', props: ['blackboard 21 _', 'chalk1 23 10 write 4', 'chalk2 23 12 write 4 1.2', 'chalk1 23 14 write 4 2.4'] },
  { en: 'Gives a talk', fr: 'Fait un exposé', eyes: 'right', arms: 'reach', props: ['flipchart 23 _', 'glint 19 4 blink 1.2'] },
  { en: 'Spreads the word', fr: 'Annonce la nouvelle', eyes: 'open', arms: 'reach', props: ['megaphone 17 6', 'signal 27 6 blink 0.7'] },
]

/** It prepares what comes next. */
const plan: Scene[] = [
  { en: 'Draws a blueprint', fr: 'Dessine un plan', eyes: 'low', arms: 'write', props: ['blueprint 22 8', 'pencil 24 6 stroll 2.6'] },
  { en: 'Plays chess', fr: 'Joue aux échecs', eyes: 'low', body: 'nod', arms: 'reach', props: ['chessboard 20 _', 'knightpiece 33 12 hop 1.8'] },
  { en: 'Pins up its notes', fr: 'Épingle ses idées', eyes: 'right', arms: 'raise', props: ['corkboard 21 5', 'postY 23 7 place1', 'postM 27 8 place2', 'postI 31 7 place3', 'postY 25 11 place4'] },
  { en: 'Marks the calendar', fr: 'Coche le calendrier', eyes: 'right', arms: 'write', props: ['calendar 22 5', 'cross 23 7 place1', 'cross 27 9 place2', 'cross 30 11 place3'] },
]

/** It brings things up to date. */
const update: Scene[] = [
  { en: 'Swaps the battery', fr: 'Change la pile', eyes: 'low', arms: 'reach', props: ['battery 21 9', 'cell 23 11 place1', 'cell 26 11 place2', 'cell 29 11 place3'] },
  { en: 'Straps a rocket to its skateboard', fr: 'Passe la vitesse supérieure', body: 'zoom', y: 4, eyes: 'squint', arms: 'spread', front: ['skateboard 1 10', 'fire1|fire2 -3 8'], behind: ['fir 22 4', 'ground 0 16'] },
]

/** It puts pieces together. */
const merge: Scene[] = [
  { en: 'Finishes a puzzle', fr: 'Termine un puzzle', eyes: 'searching', arms: 'reach', props: ['puzzle 23 8', 'piece 28 12 lower'] },
  { en: 'Glues the vase back together', fr: 'Recolle le vase', eyes: 'low', arms: 'push', props: ['vaseL 22 _ joinL 4', 'vaseR 27 _ joinR 4'] },
  { en: 'Brings two magnets together', fr: 'Rapproche deux aimants', eyes: 'right', arms: 'push', props: ['magnetL 20 8 joinL 2', 'magnetR 28 8 joinR 2', 'spark 25 4 blink 1'] },
]

/** It computes. */
const compute: Scene[] = [
  { en: 'Counts on an abacus', fr: 'Compte sur son boulier', eyes: 'low', arms: 'write', props: ['abacus1|abacus2 20 _'] },
  { en: 'Taps on a calculator', fr: 'Tape sur sa calculette', eyes: 'low', arms: 'type', props: ['calculator 22 _', 'glint 33 4 blink 1'] },
]

/** It changes settings. */
const settings: Scene[] = [
  { en: 'Slides the faders', fr: 'Règle les curseurs', eyes: 'low', arms: 'type', props: ['mixer 20 _', 'slider 21 8 hoist 4', 'slider 24 8 hoist 5 1', 'slider 27 8 hoist 3.6 2', 'slider 30 8 hoist 4.4 3'] },
  { en: 'Tunes the radio', fr: 'Cherche la bonne fréquence', eyes: 'low', arms: 'reach', props: ['radio 20 _', 'note 22 5 rise 2.2', 'notes 29 4 rise 2.6 1.2'] },
]

/** It works on a phone or a simulator. */
const phone: Scene[] = [
  { en: 'Taps a giant phone', fr: 'Teste un téléphone géant', eyes: 'right', arms: 'reach', props: ['phone 23 _', 'glint 25 7 blink 0.8', 'glint 28 10 blink 0.8 0.4'] },
  { en: 'Answers the call', fr: 'Décroche le téléphone', eyes: 'wide', arms: 'reach', props: ['phone 23 _ shake 0.3', 'ring 19 5 blink 0.5', 'ring 33 5 blink 0.5 0.25'] },
]

/** It goes back. */
const undo: Scene[] = [
  { en: 'Goes back in time', fr: 'Remonte le temps', eyes: 'wide', arms: 'cheer', props: ['clock 22 4', 'hands 25 6 unwind 0.9'] },
  { en: 'Rewinds the film', fr: 'Rembobine le film', eyes: 'right', arms: 'type', props: ['nut1|nut2 19 6', 'nut2|nut1 27 6', 'plank 21 14'] },
]

/** It thinks: no tool is running. */
const think: Scene[] = [
  { en: 'Has an idea', fr: 'A une idée', eyes: 'up', arms: 'raise', props: ['bulb 22 2 glow 1.8', 'rays 20 2 blink 0.9'] },
  { en: 'Solves the cube', fr: 'Résout son cube', eyes: 'down', arms: 'type', front: ['rubik1|rubik2 5 5'], props: ['question 24 5 float 2'] },
  { en: 'Sips a strong coffee', fr: 'Boit un café serré', eyes: 'happy', body: 'nod', props: ['cup 20 _', ...STEAM(21, 9), 'star 29 3 blink 1.6'] },
  { en: 'Meditates in mid-air', fr: 'Médite en lévitation', x: 10, y: 4, body: 'float', eyes: 'closed', arms: 'spread', legs: 'none', behind: ['aura 7 0 pulse 2', 'smoke 12 15 pulse 2', 'smoke 20 15 pulse 2 1'] },
  { en: 'Wonders about it', fr: 'Se pose des questions', eyes: 'up', arms: 'strum', props: ['question 19 7 float 2', 'question 25 3 float 2.4 0.8', 'question 31 8 float 2.8 1.6'] },
  { en: 'Observes an atom', fr: 'Observe un atome', eyes: 'right', props: ['atome 18 4', 'nucleus 25 7', 'electron 19 3 orbit 1.2'] },
  { en: 'Juggles three balls', fr: 'Jongle avec trois balles', eyes: 'up', arms: 'juggle', y: 7, props: ['ballR 0 8 juggle', 'ballB 0 8 juggle 1.2 0.4', 'ballY 0 8 juggle 1.2 0.8', ...STARS.slice(0, 1)] },
  { en: 'Paces up and down', fr: 'Fait les cent pas', body: 'pace', legs: 'walk', eyes: 'down', front: ['dots 5 -3 blink 1.2'] },
]

/** It waits for you. */
const idle: Scene[] = [
  { en: 'Takes a walk', fr: 'Se promène', body: 'pace', legs: 'walk', arms: 'alternate', behind: ['cloud 22 0 drift 5'] },
  { en: 'Plays the guitar', fr: 'Joue de la guitare', body: 'sway', eyes: 'happy', arms: 'strum', front: ['guitar 2 4'], props: ['note 20 7 rise 2.4', 'notes 25 8 rise 2.8 1.2', 'note 31 7 rise 2.2 0.6'] },
  { en: 'Plays the piano', fr: 'Joue du piano', body: 'sway', eyes: 'happy', arms: 'type', props: ['piano 19 _', 'notes 21 4 rise 2.6', 'note 29 5 rise 2.2 1.3'] },
  { en: 'Plays the drums', fr: 'Joue de la batterie', body: 'dance', x: 10, eyes: 'closed', arms: 'cheer', props: ['drums 10 9', 'note 2 5 rise 2', 'notes 29 5 rise 2.4 1'] },
  { en: 'Sings into a mic', fr: 'Chante au micro', body: 'sway', eyes: 'closed', arms: 'spread', props: ['mic 18 _', 'notes 23 6 rise 2.4', 'smallheart 29 8 rise 2.2 1.1'] },
  { en: 'Mixes on the decks', fr: 'Mixe aux platines', x: 10, y: 4, body: 'dance', eyes: 'shades', arms: 'type', hat: 'headphones', props: ['decks 10 10', 'note 3 6 rise 1.8', 'notes 29 6 rise 2.2 0.9'] },
  { en: 'Dances with headphones on', fr: 'Danse, casque sur la tête', x: 10, body: 'dance', eyes: 'happy', arms: 'alternate', legs: 'walk', hat: 'headphones', props: ['notes 2 8 rise 2.4', 'note 30 8 rise 2 0.9'] },
  { en: 'Goes skateboarding', fr: 'Fait du skate', body: 'zoom', y: 4, arms: 'spread', eyes: 'right', front: ['skateboard 1 10'], behind: ['fir 24 4', 'cloud 4 0 drift 5', 'ground 0 16'] },
  { en: 'Rides a wave', fr: 'Surfe sur la vague', x: 8, y: 1, body: 'rock', arms: 'spread', eyes: 'happy', front: ['surfboard -1 10'], props: ['wave 0 12 drift 2', 'wave 18 12 drift 2'] },
  { en: 'Rides a bike', fr: 'Fait du vélo', body: 'cross', y: 1, eyes: 'right', arms: 'push', legs: 'none', front: ['bike 2 8'], behind: ['tree 26 4', 'cloud 4 0 drift 5', 'ground 0 16'] },
  { en: 'Skips rope', fr: 'Saute à la corde', x: 10, body: 'bounce', eyes: 'happy', arms: 'spread', behind: ['rope1 8 0 blink 0.7'], props: ['rope2 8 14 blink 0.7 0.35'] },
  { en: 'Spins a hula hoop', fr: 'Fait du hula-hoop', x: 10, body: 'sway', eyes: 'happy', arms: 'up', front: ['hoop -2 5 sway 0.8'] },
  { en: 'Lifts weights', fr: 'Soulève des haltères', x: 10, eyes: 'squint', arms: 'lift', props: ['barbell 8 8 hop 2.2', 'sweat 5 4 drip 1.1', 'sweat 29 5 drip 1.3 0.5'] },
  { en: 'Scores a goal', fr: 'Marque un but', eyes: 'right', body: 'bounce', props: ['goal 26 _', 'football 17 12 kick'] },
  { en: 'Shoots a basket', fr: 'Marque un panier', eyes: 'up', arms: 'up', props: ['hoopnet 21 _', 'basketball 14 4 dunk'] },
  { en: 'Flies a kite', fr: 'Fait voler un cerf-volant', eyes: 'up', arms: 'raise', props: ['string_ 17 8', 'kite 25 0 float 1.8'] },
  { en: 'Plays a video game', fr: 'Joue à la console', eyes: 'right', arms: 'type', front: ['gamepad 4 6'], props: ['tv 21 _', 'hero 24 12 hop 0.9', 'coin 30 10 blink 0.9'] },
  { en: 'Plays with a yo-yo', fr: 'Joue au yo-yo', eyes: 'low', arms: 'reach', props: ['thread 18 7 stretch', 'thread 18 9 stretch', 'yoyo 17 6 yoyo', 'glint 28 6 blink 1.2'] },
  { en: 'Blows bubbles', fr: 'Souffle des bulles', eyes: 'happy', arms: 'reach', props: ['bubblewand 17 9', 'bubble 20 9 dash 3', 'bubble 20 6 dash 3.6 1.2', 'snotbubble 20 11 dash 4 2.4'] },
  { en: 'Waters a plant', fr: 'Arrose sa plante', eyes: 'low', arms: 'reach', props: ['flowerpot 27 _', 'plant 26 5 grow 7', 'wateringcan 17 5', 'drip 26 8 drip 0.8', 'drip 28 8 drip 0.9 0.4'] },
  { en: 'Watches a sunflower grow', fr: 'Regarde pousser son tournesol', eyes: 'up', props: ['sunflower 21 _ grow 7', 'sun 31 -3'] },
  { en: 'Builds a sandcastle', fr: 'Construit un château de sable', eyes: 'right', arms: 'type', hand: 'bucket', props: ['sandcastle 22 _', 'sun 31 -4'] },
  { en: 'Enjoys an ice cream', fr: 'Savoure une glace', eyes: 'happy', body: 'nod', arms: 'reach', hand: 'icecream', props: ['smallheart 25 7 rise 2.2', 'sun 28 0 pulse 2'] },
  { en: 'Bites into a pizza', fr: 'Croque une pizza', eyes: 'hearts', body: 'nod', props: ['pizza 21 8 float 1.6', 'smallheart 32 8 rise 2'] },
  { en: 'Dips bread in the fondue', fr: 'Trempe son pain dans la fondue', eyes: 'happy', arms: 'swing', hand: 'fork', props: ['fondue 22 _', ...STEAM(25, 6)] },
  { en: 'Eats noodles', fr: 'Mange des nouilles', eyes: 'happy', arms: 'lift', props: ['noodles 20 _', ...STEAM(24, 5)] },
  { en: 'Sets sail', fr: 'Prend la mer', x: 2, y: 3, body: 'rock', eyes: 'right', legs: 'none', back: ['sail 8 -3'], front: ['hull -1 8'], props: ['wave 0 14 drift 2', 'wave 18 14 drift 2'] },
  { en: 'Floats off in a balloon', fr: 'S’envole en montgolfière', x: 10, y: 5, body: 'float', eyes: 'happy', arms: 'wave', legs: 'none', back: ['balloon 1 -5'], front: ['basketgondola 2 6'], behind: ['cloud 1 10 drift 6', 'cloud 26 3 drift 5'] },
  { en: 'Pilots a flying saucer', fr: 'Pilote une soucoupe', x: 8, y: 3, body: 'rock', eyes: 'happy', arms: 'down', legs: 'none', front: ['ufo -2 7'], props: ['cow 22 11 float 2'] },
  { en: 'Pops out of a box', fr: 'Sort de sa boîte', x: 10, y: 3, body: 'popup', eyes: 'wide', arms: 'up', legs: 'none', front: ['spring 4 8', 'spring 4 12'], props: ['jackbox 9 12'] },
  { en: 'Walks the dog', fr: 'Promène son chien', body: 'cross', legs: 'walk', eyes: 'right', arms: 'reach', front: ['leash 17 4', 'dog1|dog2 22 4'], behind: ['tree 4 4', 'cloud 22 0 drift 5', 'ground 0 16'] },
  { en: 'Plays with a cat', fr: 'Joue avec un chat', eyes: 'happy', arms: 'wave', props: ['cat1|cat2 22 _', 'yarn 18 12 stroll 2.4', 'smallheart 28 5 rise 2.4'] },
  { en: 'Toasts marshmallows', fr: 'Grille des guimauves', eyes: 'low', arms: 'reach', props: ['logs 23 _', 'campfire1|campfire2 23 8', 'marshmallow 16 5'] },
  { en: 'Sunbathes under a parasol', fr: 'Bronze sous son parasol', x: 10, y: 7, eyes: 'shades', legs: 'none', behind: ['parasol 11 0', 'sun 0 0 pulse 2'], props: ['cocktail 29 _'] },
  { en: 'Walks on the Moon', fr: 'Marche sur la Lune', x: 2, y: 5, body: 'float', eyes: 'happy', arms: 'raise', behind: ['planet 24 0'], props: ['helmet 2 2', 'moonflag 25 6', 'ground 0 15'] },
  { en: 'Waves at you', fr: 'Te fait coucou', x: 10, eyes: 'happy', arms: 'wave', body: 'sway', props: ['smallheart 29 6 rise 2.4', 'glint 4 5 blink 1.3'] },
]

/** The work just ended. */
const done: Scene[] = [
  { en: 'Jumps under confetti', fr: 'Saute sous les confettis', x: 10, body: 'jump', eyes: 'happy', arms: 'up', props: CONFETTI },
  { en: 'Lifts the cup', fr: 'Soulève la coupe', eyes: 'happy', arms: 'cheer', props: ['trophy 21 _', 'glint 19 4 blink 0.8', 'glint 31 6 blink 1 0.4', 'star 24 1 blink 1.2 0.6'] },
  { en: 'Steps onto the podium', fr: 'Monte sur le podium', x: 10, y: 1, body: 'bounce', eyes: 'happy', arms: 'up', behind: ['podium 10 11'], props: CONFETTI.slice(0, 5) },
  { en: 'Sets off fireworks', fr: 'Tire un feu d’artifice', eyes: 'up', arms: 'cheer', props: ['firework1 18 0 burst 1.8', 'firework2 27 3 burst 2 0.9', 'firework3 21 10 burst 1.6 0.5'] },
  { en: 'Blows out the candles', fr: 'Souffle ses bougies', eyes: 'happy', body: 'nod', props: ['cake 20 _', 'confettiY 33 2 fall 2.4', 'confettiB 19 0 fall 2.8 1'] },
  { en: 'Opens a gift', fr: 'Ouvre un cadeau', eyes: 'wide', arms: 'cheer', props: ['gift 22 11', 'star 24 7 rise 2', 'glintC 28 7 rise 2.4 1.1', 'ribbon 23 7 open'] },
  { en: 'Plants a flag on the summit', fr: 'Plante son drapeau au sommet', x: 10, y: 1, eyes: 'happy', arms: 'raise', hand: 'pennant', behind: ['mountain 9 9', 'cloud 0 3 drift 5'] },
  { en: 'Crosses the finish line', fr: 'Franchit l’arrivée', body: 'zoom', legs: 'walk', eyes: 'happy', arms: 'up', behind: ['checkers 26 _', 'finishline 25 15'], props: CONFETTI.slice(1, 4) },
  { en: 'Gets a medal', fr: 'Reçoit sa médaille', x: 10, eyes: 'happy', body: 'sway', arms: 'spread', front: ['medal 4.5 4'], props: ['glint 3 4 blink 0.9', 'glint 30 6 blink 1.1 0.5'] },
  { en: 'Does a backflip', fr: 'Fait un salto', x: 10, y: 7, body: 'flip', eyes: 'happy', arms: 'up', props: STARS.slice(0, 2) },
  { en: 'Flies off like a superhero', fr: 'S’envole en super-héros', x: 10, y: 1, body: 'rock', eyes: 'squint', arms: 'raise', legs: 'none', back: ['cape 0 3'], behind: ['buildings 0 11', 'buildings 18 11'] },
  { en: 'Plays the star', fr: 'Joue les stars', x: 10, body: 'sway', eyes: 'shades', arms: 'wave', props: ['star 2 3 blink 0.7', 'star 30 2 blink 0.8 0.3', 'glint 31 11 blink 0.6', 'glint 3 11 blink 0.9 0.5'] },
  { en: 'Sends you hearts', fr: 'T’envoie des cœurs', eyes: 'hearts', arms: 'spread', props: ['heart 19 9 rise 2.2', 'heart 25 10 rise 2.6 0.8', 'smallheart 31 10 rise 2 1.4'] },
  { en: 'Pops the champagne', fr: 'Sabre le champagne', eyes: 'happy', arms: 'up', props: ['bottle 20 _', 'cork 21 6 toss 1.5', 'foam 21 5 rise 1.2', 'foam 23 6 rise 1.4 0.6'] },
  { en: 'Becomes king', fr: 'Devient roi', x: 10, eyes: 'happy', body: 'sway', hat: 'crown', behind: ['throne 10 4'], props: ['glint 4 3 blink 1', 'glint 29 4 blink 1.2 0.5'] },
]

/** It rewrites your message. */
const refine: Scene[] = [
  { en: 'Waves a magic wand', fr: 'Donne un coup de baguette', eyes: 'happy', arms: 'wave', hand: 'magicwand', props: ['scribble 22 5 wipe', 'clean1 22 5 write', 'scribble 22 9 wipe 3.6 0.4', 'clean2 22 9 write 3.6 0.4', 'glint 20 1 blink 0.7', 'glint 31 12 blink 0.9'] },
  { en: 'Writes with a quill', fr: 'Écrit à la plume', eyes: 'low', arms: 'write', props: ['sheet 21 _', 'ink1 23 8 write 4', 'ink2 23 10 write 4 1', 'ink1 23 12 write 4 2', 'quill 24 4 stroll 2'] },
  { en: 'Rubs out the mistakes', fr: 'Gomme les fautes', eyes: 'low', arms: 'write', props: ['sheet 21 _', 'ink1 23 8', 'strike 23 10 wipe 3', 'ink2 23 13', 'eraser 23 10 patrol 2'] },
  { en: 'Types on a typewriter', fr: 'Tape à la machine', eyes: 'low', arms: 'type', props: ['typewriter 20 _', 'notes 23 1 rise 2'] },
  { en: 'Irons the sentences', fr: 'Repasse les phrases', eyes: 'low', arms: 'write', props: ['plank 21 13', 'crumpled 21 11 wipe 3', 'iron 20 8 patrol 3', 'steam 25 3 rise 1.6', 'steam 29 4 rise 1.9 0.8'] },
  { en: 'Trims the loose ends', fr: 'Coupe ce qui dépasse', eyes: 'right', arms: 'type', props: ['scissors1|scissors2 18 9', 'sheet 27 _', 'page 25 12 drip 1.4', 'page 23 13 drip 1.7 0.8'] },
  { en: 'Sculpts the words', fr: 'Sculpte les mots', eyes: 'low', arms: 'swing', hand: 'hammer', props: ['marble 22 _', 'sawdust 20 11 drip 0.8', 'sawdust 19 12 drip 1 0.5', 'spark 19 8 blink 0.9'] },
  { en: 'Highlights the key points', fr: 'Surligne l’essentiel', eyes: 'low', arms: 'write', props: ['sheet 21 _', 'ink1 23 8', 'ink1 23 11', 'ink2 23 14', 'neon 23 11 write 3', 'highlighter 22 7 patrol 3'] },
]

/** Nothing has happened for a while. */
const asleep: Scene[] = [
  { en: 'Sleeps standing up', fr: 'Dort debout', eyes: 'closed', body: 'nod', props: ZZZ },
  { en: 'Sleeps in bed', fr: 'Dort dans son lit', x: 7, y: 5, eyes: 'closed', legs: 'none', behind: ['moon 0 0'], props: ['bed 5 11', 'blanket 11 9', 'z 25 4 rise 3', 'Z 29 2 rise 3 1.5'] },
  { en: 'Counts sheep', fr: 'Compte les moutons', eyes: 'closed', behind: ['sheep1|sheep2 36 12 leap 4', 'sheep1|sheep2 36 12 leap 4 2', 'fence 25 _'], props: ['z 18 3 rise 3'] },
  { en: 'Sleeps in a hammock', fr: 'Dort dans son hamac', x: 10, y: 4, eyes: 'closed', legs: 'none', body: 'sway', behind: ['tree 2 _', 'tree 28 _'], props: ['hammock 8 10', 'z 25 2 rise 3'] },
  { en: 'Sleeps on a cloud', fr: 'Dort sur un nuage', x: 9, y: 3, eyes: 'closed', body: 'float', legs: 'none', front: ['cottoncloud -2 8'], behind: ['moon 1 1', 'speck 30 12 blink 1.4', 'speck 5 13 blink 1.9'], props: ['Z 28 2 rise 3'] },
  { en: 'Sleeps in a tent', fr: 'Dort sous la tente', x: 10, y: 11, eyes: 'closed', legs: 'none', body: 'breathe', behind: ['tent 3 2', 'moon 1 1', 'speck 10 2 blink 1.5', 'speck 33 8 blink 1.2'], props: ['z 27 6 rise 3'] },
  { en: 'Blows a sleep bubble', fr: 'Fait une bulle en dormant', x: 6, eyes: 'closed', body: 'nod', front: ['snotbubble 8 3 inflate 3'], props: ['z 25 6 rise 3', 'Z 28 4 rise 3 1.5'] },
  { en: 'Sleeps on the Moon', fr: 'Dort sur la Lune', x: 12, y: 3, eyes: 'closed', legs: 'none', body: 'breathe', behind: ['bigmoon 8 3'], props: ['z 29 3 rise 3', 'speck 3 4 blink 1.4', 'speck 33 12 blink 1.8'] },
  { en: 'Hugs a teddy', fr: 'Serre son doudou', eyes: 'closed', arms: 'push', body: 'nod', props: ['teddy 18 _ float 3.6', 'z 25 5 rise 3', 'smallheart 29 8 rise 3.4 1.2'] },
  { en: 'Ignores the alarm', fr: 'Ignore son réveil', eyes: 'closed', props: ['alarm 22 _ shake', 'ring 18 4 blink 0.4', 'ring 33 4 blink 0.4 0.2', 'z 17 2 rise 3'] },
]

/** The prompt cache went cold. */
const cold: Scene[] = [
  { en: 'Shivers in the snow', fr: 'Grelotte sous la neige', body: 'shiver', tint: 'frozen', eyes: 'squint', arms: 'push', props: ['snowdrift 18 _', ...SNOW] },
  { en: 'Builds a snowman', fr: 'Fait un bonhomme de neige', eyes: 'happy', hat: 'beanie', arms: 'wave', props: ['snowman 22 _', ...SNOW.slice(1, 5)] },
  { en: 'Warms up by the fire', fr: 'Se réchauffe au feu', eyes: 'happy', body: 'nod', arms: 'reach', front: ['scarf 1 5'], props: ['logs 22 _', 'campfire1|campfire2 22 8', 'snow 33 0 fall 3', 'snow 19 0 fall 3.6 1.4'] },
  { en: 'Shelters in an igloo', fr: 'S’abrite dans son igloo', eyes: 'squint', hat: 'beanie', arms: 'wave', body: 'shiver', behind: ['igloo 16 _'], props: SNOW.slice(0, 3) },
  { en: 'Skis down the slope', fr: 'Dévale la piste à ski', body: 'ski', y: 2, eyes: 'happy', arms: 'spread', hat: 'beanie', legs: 'none', front: ['skis -1 8', 'skipole 16 4'], behind: ['fir 27 1', 'slope 0 13'] },
  { en: 'Goes sledding', fr: 'Fait de la luge', body: 'zoom', y: 5, eyes: 'wide', arms: 'up', legs: 'none', hat: 'beanie', front: ['sled -1 8'], behind: ['fir 2 3', 'fir 25 3', 'ice 0 15'] },
  { en: 'Skates on the ice', fr: 'Patine sur la glace', body: 'skate', y: 4, eyes: 'happy', arms: 'spread', front: ['skates 1 10', 'scarf 1 5'], behind: ['ice 0 15'] },
  { en: 'Meets a penguin', fr: 'Rencontre un pingouin', eyes: 'right', arms: 'wave', body: 'shiver', props: ['penguin1|penguin2 23 _', 'snow 20 0 fall 3.4', 'snow 33 0 fall 3 1.2'] },
  { en: 'Is stuck in an ice cube', fr: 'Est pris dans un glaçon', x: 8, y: 5, body: 'shiver', tint: 'frozen', eyes: 'wide', legs: 'none', behind: ['icecube 6 3'], props: ['bigdrop 5 11 drip 1.6', 'bigdrop 26 10 drip 2 0.8'] },
  { en: 'Drinks a hot chocolate', fr: 'Boit un chocolat chaud', eyes: 'happy', hat: 'beanie', body: 'nod', front: ['scarf 1 5'], props: ['hotchocolate 21 _', ...STEAM(22, 7), 'snow 31 0 fall 3.2'] },
  { en: 'Shovels the snow', fr: 'Déneige l’entrée', eyes: 'low', arms: 'swing', hand: 'shovel', hat: 'beanie', props: ['snowdrift 20 _', 'flake 22 9 toss 1.2', 'snow 30 0 fall 3'] },
]

/** The conversation, or the plan, is almost full. */
const full: Scene[] = [
  { en: 'Buckles under the boxes', fr: 'Croule sous les cartons', eyes: 'wide', arms: 'push', props: ['box 19 12', 'box 28 12', 'box 23 7 lean', 'box 25 2 lean 1.4', 'sweat 17 2 drip'] },
  { en: 'Fights the paperwork', fr: 'Se bat avec les papiers', eyes: 'crossed', arms: 'up', props: ['papers 21 _ lean 1.6', 'paper 19 0 fall 2.6', 'paper 31 0 fall 3 1.4'] },
  { en: 'Jumps on a full suitcase', fr: 'Saute sur sa valise', x: 10, y: 1, body: 'bounce', eyes: 'squint', arms: 'up', props: ['laundry 11 9 shake', 'suitcase 10 10'] },
  { en: 'Pushes a boulder', fr: 'Pousse un rocher', body: 'push', eyes: 'squint', arms: 'push', legs: 'walk', tint: 'flushed', props: ['rock 19 _ slide 0.9', 'sweat 15 1 drip 0.9', 'sweat 8 1 drip 1.1 0.5'] },
  { en: 'Swims in paperwork', fr: 'Nage dans la paperasse', x: 10, y: 5, body: 'rock', eyes: 'wide', arms: 'cheer', legs: 'none', props: ['paper 2 11', 'paper 7 12', 'paper 12 12', 'paper 17 12', 'paper 22 12', 'paper 27 11', 'paper 31 12', 'paper 4 0 fall 2.8', 'paper 29 0 fall 2.4 1.3'] },
  { en: 'Blows up a balloon too far', fr: 'Gonfle un ballon trop gros', eyes: 'wide', tint: 'flushed', arms: 'push', props: ['bigballoon 18 2 inflate 4'] },
  { en: 'Bails out the rising water', fr: 'Vide l’eau qui monte', eyes: 'squint', arms: 'lift', hand: 'bucket', legs: 'none', y: 8, props: ['water 0 13 float 2', 'water 18 13 float 2', 'bigdrop 21 4 toss 1.4'] },
  { en: 'Drags a huge sack', fr: 'Traîne un sac énorme', x: 18, body: 'push', eyes: 'squint', legs: 'walk', arms: 'push', tint: 'flushed', props: ['sac 4 _ slide 0.9', 'sweat 35 4 drip 0.9'] },
  { en: 'Carries too many plates', fr: 'Porte trop d’assiettes', body: 'rock', eyes: 'up', arms: 'up', front: ['plates 17 -8 lean 1'], props: ['sweat 4 2 drip'] },
  { en: 'Does the big clean-up', fr: 'Fait le grand ménage', eyes: 'low', body: 'sway', arms: 'write', props: ['broom 17 8 slide 0.8', 'dustpile 23 _', 'speck 25 10 rise 1.4', 'speck 30 10 rise 1.8 0.7'] },
]

export const SCENES = {
  list,
  read,
  write,
  fix,
  search,
  web,
  test,
  build,
  install,
  run,
  ship,
  save,
  clean,
  sort,
  move,
  download,
  send,
  design,
  photo,
  measure,
  secure,
  connect,
  data,
  wait,
  delegate,
  translate,
  explain,
  plan,
  update,
  merge,
  compute,
  settings,
  phone,
  undo,
  think,
  idle,
  done,
  refine,
  asleep,
  cold,
  full,
} satisfies Record<string, readonly Scene[]>

export type Task = keyof typeof SCENES

export const TASKS = Object.keys(SCENES) as Task[]

/** A scene's id: where it stands in the list. Add new ones at the end. */
export const ALL: readonly Scene[] = Object.values(SCENES).flat()
