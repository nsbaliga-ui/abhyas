import type { Generator } from '../../types';
import { factTF, matchDraft, mcq4, mcqFixed, poolMCQ, type Fact, type PoolMCQ } from './scikit';
import { SPECTRUM, filters, glassBlock, mirror } from './scifig';

// Question recipes for Chapter 6 (Light, galaxies, rocks in space). Answers are worked out, never typed by hand.

const T1 = 'sc8-c6-1', T2 = 'sc8-c6-2', T3 = 'sc8-c6-3', T4 = 'sc8-c6-4', T5 = 'sc8-c6-5', T6 = 'sc8-c6-6';

// ---------- colour model: a colour of light = which of red, green, blue it contains ----------
type RGB = [boolean, boolean, boolean];
const COLOURS: { name: string; rgb: RGB; hex: string }[] = [
  { name: 'red', rgb: [true, false, false], hex: '#ef4444' },
  { name: 'green', rgb: [false, true, false], hex: '#22c55e' },
  { name: 'blue', rgb: [false, false, true], hex: '#3b82f6' },
  { name: 'yellow', rgb: [true, true, false], hex: '#eab308' },
  { name: 'magenta', rgb: [true, false, true], hex: '#d946ef' },
  { name: 'cyan', rgb: [false, true, true], hex: '#06b6d4' },
  { name: 'white', rgb: [true, true, true], hex: '#e5e7eb' },
  { name: 'black', rgb: [false, false, false], hex: '#111827' },
];
const byName = (n: string) => COLOURS.find((c) => c.name === n)!;
const nameOf = (rgb: RGB) => COLOURS.find((c) => c.rgb.every((v, i) => v === rgb[i]))!.name;
const both = (a: RGB, b: RGB): RGB => [a[0] && b[0], a[1] && b[1], a[2] && b[2]];
const either = (a: RGB, b: RGB): RGB => [a[0] || b[0], a[1] || b[1], a[2] || b[2]];
const parts = (rgb: RGB) => ['red', 'green', 'blue'].filter((_, i) => rgb[i]);
const partsText = (rgb: RGB) => (parts(rgb).length ? parts(rgb).join(' + ') : 'nothing');
const colourWrong = (right: string) => COLOURS.map((c) => c.name).filter((n) => n !== right);

// ---------- media for refraction ----------
const MEDIA: { name: string; dense: number }[] = [
  { name: 'air', dense: 0 },
  { name: 'water', dense: 1 },
  { name: 'glass', dense: 2 },
  { name: 'diamond', dense: 3 },
];

const MIRROR_WORDS = { same: ['MOM', 'WOW', 'TOOT', 'OTTO', 'AHA', 'TOT', 'MUM', 'TAT', 'HAH', 'XOX'], notSame: ['DAD', 'BOB', 'NOON', 'KAYAK', 'MAT', 'TOM', 'HOW', 'MAY', 'SEES', 'POP', 'EYE', 'CAT'] };

const FACTS1: Fact[] = [
  ['Light travels in straight lines.', true, 'That is why shadows have sharp edges.'],
  ['The angle of incidence is measured between the ray and the mirror.', false, 'It is measured between the ray and the NORMAL.'],
  ['The image in a plane mirror is upside down.', false, 'It is upright (but left and right are swapped).'],
  ['A plane mirror image is as far behind the mirror as the object is in front.', true, 'Same distance behind.'],
  ['A rough surface reflects light in many directions.', true, 'This is diffuse reflection.'],
  ['The image in a plane mirror can be caught on a screen.', false, 'It is a virtual image, so it cannot.'],
  ['A periscope uses two mirrors.', true, 'Each at 45° to the tube.'],
  ['When light hits a mirror along the normal, it reflects straight back.', true, 'Angle of incidence 0° → angle of reflection 0°.'],
];
const FACTS2: Fact[] = [
  ['Light slows down when it goes from air into water.', true, 'Water is denser than air.'],
  ['Light bends away from the normal when it enters glass from air.', false, 'It bends TOWARDS the normal going into glass.'],
  ['Refraction happens because light changes speed.', true, 'That is the cause.'],
  ['A ray that leaves a rectangular glass block is parallel to the ray that went in.', true, 'The two bends cancel out.'],
  ['Refraction is light bouncing off a surface.', false, 'That is reflection. Refraction is bending as light goes INTO a new material.'],
  ['Lenses in spectacles work by refraction.', true, 'They bend light to focus it.'],
  ['Light travels fastest in glass.', false, 'Fastest in a vacuum/air; slower in water; slower still in glass.'],
];
const FACTS3: Fact[] = [
  ['White light is a mixture of colours.', true, 'A prism shows this.'],
  ['Red light is refracted more than violet light.', false, 'Violet is refracted most; red least.'],
  ['A second prism can turn a spectrum back into white light.', true, 'Newton did this.'],
  ['You see a rainbow when you face the Sun.', false, 'The Sun must be BEHIND you.'],
  ['Indigo comes between blue and violet in the spectrum.', true, 'ROY G BIV.'],
  ['Each colour of light is refracted by the same amount.', false, 'They are refracted by different amounts — that is why they spread out.'],
];
const FACTS4: Fact[] = [
  ['Red, green and blue light together make white light.', true, 'All three primaries → white.'],
  ['Mixing red and green light makes brown.', false, 'Red + green LIGHT = yellow (brown is for paints).'],
  ['A blue filter absorbs red light.', true, 'It lets through only blue.'],
  ['A white object looks red in red light.', true, 'It reflects whatever colour shines on it.'],
  ['A black object reflects all colours.', false, 'It absorbs all colours.'],
  ['A green object looks green in blue light.', false, 'No green in blue light → it looks black.'],
  ['Yellow light contains red and green light.', true, 'Yellow = red + green.'],
];
const FACTS5: Fact[] = [
  ['The Sun is a star in the Milky Way galaxy.', true, 'One of hundreds of billions.'],
  ['A light-year measures time.', false, 'It measures DISTANCE.'],
  ['Galaxies contain stars, gas and dust.', true, 'And planets, held by gravity.'],
  ['The Milky Way is an elliptical galaxy.', false, 'It is a spiral galaxy.'],
  ['There are billions of galaxies in the Universe.', true, 'Ours is just one.'],
  ['When we look at a distant galaxy, we see it as it was in the past.', true, 'Its light took a long time to reach us.'],
  ['The Solar System and the Milky Way are the same thing.', false, 'The Solar System is one star and its planets; the Milky Way has billions of stars.'],
  ['Andromeda is a spiral galaxy.', true, 'Like the Milky Way.'],
];
const FACTS6: Fact[] = [
  ['Most asteroids orbit the Sun between Mars and Jupiter.', true, 'In the asteroid belt.'],
  ['Most meteors burn up before reaching the ground.', true, 'Only a few pieces land as meteorites.'],
  ['A meteorite is a streak of light in the sky.', false, 'That is a meteor. A meteorite lands on the ground.'],
  ['A comet\'s tail points away from the Sun.', true, 'It is pushed away from the Sun.'],
  ['Dust from a big asteroid impact could make the Earth colder.', true, 'It blocks sunlight.'],
  ['The Moon has few craters because it has a thick atmosphere.', false, 'It has NO atmosphere, so it has many craters.'],
  ['An asteroid impact about 66 million years ago helped wipe out most dinosaurs.', true, 'The Chicxulub impact in Mexico.'],
  ['Meteors are much farther away than the stars.', false, 'Meteors are in our own atmosphere — far closer than any star.'],
];

const p = (rows: string[][]): PoolMCQ[] => rows.map(([q, right, w1, w2, w3, why]) => [q, right, [w1, w2, w3], why]);

const EVERYDAY2 = p([
  ['A straw in a glass of water looks bent. What causes this?', 'refraction', 'reflection', 'dispersion', 'absorption', 'Light bends as it leaves the water.'],
  ['Which of these uses refraction to work?', 'a magnifying glass', 'a plane mirror', 'a periscope', 'a shiny spoon', 'A magnifying glass is a lens — it bends light.'],
  ['Light goes from glass into air. What happens to its speed?', 'It speeds up', 'It slows down', 'It stays the same', 'It stops', 'Air is less dense than glass.'],
  ['A fish in a pond looks closer to the surface than it really is. Why?', 'Light bends as it leaves the water', 'Water magnifies fish', 'The fish swims up', 'Light reflects off the fish', 'Refraction at the water surface.'],
]);
const TYPES5 = p([
  ['A galaxy looks like a smooth oval with no arms. What type is it?', 'elliptical', 'spiral', 'irregular', 'barred spiral', 'Smooth oval = elliptical.'],
  ['A galaxy has a bright centre with arms curling out. What type is it?', 'spiral', 'elliptical', 'irregular', 'globular', 'Arms = spiral.'],
  ['A galaxy has no clear shape at all. What type is it?', 'irregular', 'spiral', 'elliptical', 'barred spiral', 'No shape = irregular.'],
  ['What is the nearest large galaxy to the Milky Way?', 'Andromeda', 'the Sun', 'Jupiter', 'the asteroid belt', 'Andromeda, about 2.5 million light-years away.'],
  ['What is a galaxy mostly made of?', 'stars, gas and dust', 'planets only', 'asteroids', 'water and ice', 'Billions of stars plus gas and dust.'],
]);
const TERMS6 = p([
  ['A rocky object orbiting the Sun, mostly between Mars and Jupiter, is called…', 'an asteroid', 'a meteor', 'a comet', 'a galaxy', 'Asteroids are in the asteroid belt.'],
  ['A small piece of rock travelling through space is called…', 'a meteoroid', 'a meteorite', 'a meteor', 'a planet', 'In space → meteoroid.'],
  ['A streak of light made when a space rock burns up in the atmosphere is called…', 'a meteor', 'a meteorite', 'an asteroid', 'a comet', 'The light = meteor.'],
  ['A space rock that survives and lands on the Earth is called…', 'a meteorite', 'a meteor', 'a meteoroid', 'an asteroid', 'On the ground = meteorite.'],
  ['A lump of ice and dust with a glowing tail when near the Sun is called…', 'a comet', 'an asteroid', 'a meteor', 'a star', 'Comets are icy.'],
  ['The hole made in the ground when a large rock hits is called…', 'a crater', 'a meteor', 'a canyon', 'a volcano', 'Impact craters.'],
]);

export const generators: Generator[] = [
  // ======================= 6.1 Reflection =======================
  {
    id: 's61-angle', topicId: T1, level: 1,
    make(r) {
      const i = 5 * r.int(3, 15), askR = r.next() < 0.6;
      return {
        type: 'input', suffix: '°',
        prompt: askR ? `A ray hits a plane mirror. The **angle of incidence** is ${i}°. What is the angle of reflection?` : `A ray reflects off a plane mirror. The **angle of reflection** is ${i}°. What was the angle of incidence?`,
        answer: { kind: 'number', value: i },
        hints: ['Law of reflection: angle of incidence = angle of reflection.'],
        solution: [`i = r, so the answer is ${i}°`],
        figure: mirror({ i, values: false }),
      };
    },
  },
  {
    id: 's61-surface', topicId: T1, level: 2,
    make(r) {
      const t = 5 * r.int(2, 16);
      return {
        type: 'input', suffix: '°',
        prompt: `A ray hits a plane mirror. The angle between the ray and the **mirror surface** is ${t}°. What is the angle of reflection?`,
        answer: { kind: 'number', value: 90 - t },
        hints: ['Angles are measured from the NORMAL, not the mirror.', `The normal is at 90° to the mirror, so angle of incidence = 90° − ${t}°.`],
        solution: [`Angle of incidence = 90° − ${t}° = ${90 - t}°`, `Angle of reflection = ${90 - t}°`],
      };
    },
  },
  {
    id: 's61-between', topicId: T1, level: 2,
    make(r) {
      const i = 5 * r.int(2, 16), fwd = r.next() < 0.5;
      return {
        type: 'input', suffix: '°',
        prompt: fwd ? `The angle of incidence is ${i}°. What is the angle **between** the incident ray and the reflected ray?` : `The angle between the incident ray and the reflected ray is ${2 * i}°. What is the angle of incidence?`,
        answer: { kind: 'number', value: fwd ? 2 * i : i },
        hints: ['The normal sits exactly in the middle of the two rays.', fwd ? 'Add the angle of incidence and the angle of reflection.' : 'Half of the angle is on each side of the normal.'],
        solution: fwd ? [`r = i = ${i}°`, `Angle between the rays = ${i}° + ${i}° = ${2 * i}°`] : [`i = r, and i + r = ${2 * i}°`, `i = ${2 * i}° ÷ 2 = ${i}°`],
        figure: mirror({ i, values: false }),
      };
    },
  },
  {
    id: 's61-image', topicId: T1, level: 1,
    make(r) {
      const name = r.pick(['Riya', 'Kabir', 'Meera', 'Arjun', 'Tara', 'Dev']);
      const d = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), k = r.int(0, 2), step = r.pick([0.5, 1]);
      const q = [
        { ask: `How far behind the mirror is ${name}'s image?`, v: d, sol: [`The image is the same distance behind the mirror: ${d} m`] },
        { ask: `How far is ${name} from their image?`, v: 2 * d, sol: [`Image is ${d} m behind the mirror`, `${d} + ${d} = ${2 * d} m`] },
        { ask: `${name} walks ${step} m towards the mirror. How far is ${name} from their image now?`, v: 2 * (d - step) > 0 ? 2 * (d - step) : 2 * d, sol: [`New distance from mirror: ${d} − ${step} = ${d - step} m`, `Distance to image = 2 × ${d - step} = ${2 * (d - step)} m`] },
      ][d - step > 0 ? k : Math.min(k, 1)];
      return {
        type: 'input', suffix: 'm',
        prompt: `${name} stands ${d} m in front of a plane mirror. ${q.ask}`,
        answer: { kind: 'number', value: q.v },
        hints: ['The image is as far BEHIND the mirror as the object is in front.'],
        solution: q.sol,
      };
    },
  },
  {
    id: 's61-word', topicId: T1, level: 3,
    make(r) {
      const right = r.pick(MIRROR_WORDS.same), wrong = r.shuffle(MIRROR_WORDS.notSame).slice(0, 3);
      return mcq4('Which word looks **exactly the same** when you see it in a plane mirror?', right, wrong,
        ['A mirror swaps left and right: the letters come in reverse order AND each letter is flipped.', 'Every letter must look the same when flipped (like A, H, I, M, O, T, U, V, W, X, Y), and the word must read the same backwards.'],
        [`${right}: every letter is symmetrical and the word reads the same backwards.`, `${wrong[0]}: ${/[BCDEKNPS]/.test(wrong[0]) ? 'has a letter that looks different when flipped' : 'does not read the same backwards'}.`]);
    },
  },
  {
    id: 's61-label', topicId: T1, level: 1,
    make(r) {
      const i = 5 * r.int(5, 11);
      return matchDraft('Label the diagram: match each letter to its name.', [['A', 'incident ray'], ['B', 'reflected ray'], ['C', 'normal'], ['D', 'mirror']],
        ['The ray going in to the mirror is the incident ray. The dashed line is the normal.'], ['A → incident ray, B → reflected ray, C → normal, D → mirror'],
        { left: 'Letter', right: 'Name', figure: mirror({ i, letters: true, values: false }) });
    },
  },
  { id: 's61-tf', topicId: T1, level: 1, make: (r) => factTF(r, FACTS1, 'Remember the law of reflection and the properties of a mirror image.') },

  // ======================= 6.2 Refraction =======================
  {
    id: 's62-bend', topicId: T2, level: 1,
    make(r) {
      const [a, b] = r.shuffle(MEDIA).slice(0, 2);
      const normal = r.next() < 0.18, askSpeed = r.next() < 0.4;
      const denser = b.dense > a.dense;
      if (askSpeed) {
        return mcqFixed(`Light passes from **${a.name}** into **${b.name}**. What happens to its speed?`, ['It speeds up', 'It slows down', 'It stays the same'], denser ? 1 : 0,
          ['Order of optical density: air < water < glass < diamond. Denser = slower.'], [`${cap(b.name)} is ${denser ? 'denser' : 'less dense'} than ${a.name}, so the light ${denser ? 'slows down' : 'speeds up'}.`]);
      }
      if (normal) {
        return mcqFixed(`A ray of light travels from **${a.name}** into **${b.name}** along the normal (at 90° to the surface). Which way does it bend?`, ['Towards the normal', 'Away from the normal', 'It does not bend'], 2,
          ['What happens to a ray that hits the surface straight on?'], ['Along the normal, the speed changes but the direction does not → it does not bend.']);
      }
      return mcqFixed(`A ray of light travels from **${a.name}** into **${b.name}** at an angle. Which way does it bend?`, ['Towards the normal', 'Away from the normal', 'It does not bend'], denser ? 0 : 1,
        ['Order of optical density: air < water < glass < diamond.', 'Into denser → slows → towards the normal.'], [`${cap(b.name)} is ${denser ? 'denser' : 'less dense'} than ${a.name}`, `so the light ${denser ? 'slows down and bends towards' : 'speeds up and bends away from'} the normal.`]);
    },
  },
  {
    id: 's62-label', topicId: T2, level: 2,
    make(r) {
      const i = 5 * r.int(7, 11);
      return matchDraft('Label the diagram of light passing through a glass block.', [['A', 'incident ray'], ['B', 'refracted ray'], ['C', 'emergent ray'], ['D', 'normal']],
        ['The ray inside the glass is the refracted ray; the one that comes out is the emergent ray.'], ['A → incident ray, B → refracted ray, C → emergent ray, D → normal'],
        { left: 'Letter', right: 'Name', figure: glassBlock({ i, letters: true }) });
    },
  },
  { id: 's62-why', topicId: T2, level: 1, make: (r) => poolMCQ(r, EVERYDAY2, 'Bending of light when it changes material = refraction.') },
  { id: 's62-tf', topicId: T2, level: 1, make: (r) => factTF(r, FACTS2, 'Into a denser material: slower, towards the normal.') },

  // ======================= 6.3 Making rainbows =======================
  {
    id: 's63-between', topicId: T3, level: 1,
    make(r) {
      const k = r.int(1, 5), names = SPECTRUM.map((c) => c.name);
      return mcq4(`Which colour comes **between ${names[k - 1]} and ${names[k + 1]}** in the spectrum?`, names[k], r.shuffle(names.filter((_, j) => j !== k)),
        ['Say ROY G BIV: Red, Orange, Yellow, Green, Blue, Indigo, Violet.'], [`${names.join(', ')}`, `Between ${names[k - 1]} and ${names[k + 1]} is ${names[k]}.`]);
    },
  },
  {
    id: 's63-more', topicId: T3, level: 2,
    make(r) {
      const [x, y] = r.shuffle(SPECTRUM.map((_, j) => j)).slice(0, 2);
      const most = r.next() < 0.5;
      const right = most ? Math.max(x, y) : Math.min(x, y);
      const opts = [SPECTRUM[x].name, SPECTRUM[y].name];
      return mcqFixed(`A prism splits white light. Which is refracted (bent) **${most ? 'more' : 'less'}**: ${opts[0]} or ${opts[1]}?`, [cap(opts[0]), cap(opts[1])], right === x ? 0 : 1,
        ['Red is bent the least, violet the most. The order follows ROY G BIV.'], [`Going from red to violet the bending increases.`, `${cap(SPECTRUM[right].name)} is bent ${most ? 'more' : 'less'}.`]);
    },
  },
  { id: 's63-tf', topicId: T3, level: 1, make: (r) => factTF(r, FACTS3, 'White light is a mixture; violet bends most, red least.') },

  // ======================= 6.4 Colours of light =======================
  {
    id: 's64-seen', topicId: T4, level: 2,
    make(r) {
      const obj = r.pick(['red', 'green', 'blue', 'white', 'black', 'yellow', 'cyan', 'magenta'].map(byName));
      const light = r.pick(['red', 'green', 'blue', 'white', 'yellow'].map(byName));
      const seen = nameOf(both(obj.rgb, light.rgb));
      const thing = r.pick(['ball', 'T-shirt', 'card', 'flower', 'book']);
      return mcq4(`A **${obj.name}** ${thing} is lit by **${light.name}** light only. What colour does it look?`, seen, r.shuffle(colourWrong(seen)),
        [`Which colours are in ${light.name} light? (${partsText(light.rgb)})`, `Which colours can a ${obj.name} object reflect? (${partsText(obj.rgb)})`],
        [`Light contains: ${partsText(light.rgb)}`, `A ${obj.name} object reflects: ${partsText(obj.rgb)}`, `Reflected: ${partsText(both(obj.rgb, light.rgb))} → it looks ${seen}`]);
    },
  },
  {
    id: 's64-filter', topicId: T4, level: 2,
    make(r) {
      const n = r.next() < 0.5 ? 1 : 2;
      const fs = r.shuffle(['red', 'green', 'blue', 'yellow', 'cyan', 'magenta'].map(byName)).slice(0, n);
      let light: RGB = [true, true, true];
      for (const fl of fs) light = both(light, fl.rgb);
      const out = nameOf(light);
      const right = out === 'black' ? 'no light (black)' : `${out} light`;
      const wrong = colourWrong(out).filter((c) => c !== 'white').map((c) => (c === 'black' ? 'no light (black)' : `${c} light`));
      return mcq4(`White light shines through ${n === 1 ? `a **${fs[0].name}** filter` : `a **${fs[0].name}** filter and then a **${fs[1].name}** filter`}. What comes out?`, right, r.shuffle(wrong),
        ['A filter only lets through the colours it is made of. The rest are absorbed.', `${fs.map((fl) => `${fl.name} filter lets through: ${partsText(fl.rgb)}`).join('; ')}`],
        [`White = red + green + blue`, ...fs.map((fl) => `${fl.name} filter lets through ${partsText(fl.rgb)}`), `What gets through: ${partsText(light)} → ${right}`],
        filters(fs.map((fl) => ({ name: fl.name, hex: fl.hex })), out === 'black' ? null : { name: out, hex: byName(out).hex }));
    },
  },
  {
    id: 's64-mix', topicId: T4, level: 1,
    make(r) {
      const prim = ['red', 'green', 'blue'].map(byName);
      const pick = r.next() < 0.25 ? prim : r.shuffle(prim).slice(0, 2);
      let mix: RGB = [false, false, false];
      for (const c of pick) mix = either(mix, c.rgb);
      const out = nameOf(mix);
      return mcq4(`Spotlights of **${pick.map((c) => c.name).join('**, **').replace(/\*\*, \*\*([^*]+)$/, '** and **$1')}** light shine on the same patch of a white wall. What colour is the patch?`, out, ['brown', ...r.shuffle(colourWrong(out).filter((c) => c !== 'black'))],
        ['This is mixing LIGHT (adding), not paint.', 'R + G = yellow, R + B = magenta, G + B = cyan, all three = white.'], [`${pick.map((c) => c.name).join(' + ')} = ${out}`]);
    },
  },
  { id: 's64-tf', topicId: T4, level: 1, make: (r) => factTF(r, FACTS4, 'Objects reflect, filters transmit — only their own colours.') },

  // ======================= 6.5 Galaxies =======================
  {
    id: 's65-ly', topicId: T5, level: 2,
    make(r) {
      const d = r.pick([2, 4, 5, 8, 10, 20, 50, 100]), km = r.next() < 0.5;
      const star = r.pick(['A star', 'A bright star', 'A nearby star', 'A star in the Milky Way']);
      return km ? {
        type: 'input', suffix: 'trillion km',
        prompt: `One light-year is about **9.5 trillion km**. ${star} is ${d} light-years away. About how far is that in trillion km?`,
        answer: { kind: 'number', value: Math.round(d * 9.5 * 10) / 10 },
        hints: [`Multiply ${d} by 9.5.`],
        solution: [`${d} × 9.5 = ${Math.round(d * 9.5 * 10) / 10} trillion km`],
      } : {
        type: 'input', suffix: 'years',
        prompt: `${star} is ${d} light-years away. How many years ago did the light we see tonight leave it?`,
        answer: { kind: 'number', value: d },
        hints: ['Light travels 1 light-year in 1 year.'],
        solution: [`${d} light-years → the light took ${d} years to reach us.`, 'We see the star as it was then.'],
      };
    },
  },
  { id: 's65-type', topicId: T5, level: 1, make: (r) => poolMCQ(r, TYPES5, 'Spiral = arms, elliptical = smooth oval, irregular = no shape.') },
  { id: 's65-tf', topicId: T5, level: 1, make: (r) => factTF(r, FACTS5, 'A galaxy is billions of stars held by gravity. A light-year is a distance.') },

  // ======================= 6.6 Rocks in space =======================
  { id: 's66-term', topicId: T6, level: 1, make: (r) => poolMCQ(r, TERMS6, 'Meteoroid = in space, meteor = the light, meteorite = on the ground.') },
  { id: 's66-tf', topicId: T6, level: 1, make: (r) => factTF(r, FACTS6, 'Think about where each kind of space rock is found and what impacts do.') },
  {
    id: 's66-order', topicId: T6, level: 2,
    make(r) {
      const steps = ['A big asteroid hits the Earth', 'Dust and rock are thrown into the atmosphere', 'Sunlight is blocked and the Earth gets colder', 'Plants cannot photosynthesise and die', 'Animals lose their food and many species die out'];
      const k = r.int(1, 3);
      return mcq4(`An asteroid hits the Earth. What happens straight AFTER this step: "${steps[k]}"?`, steps[k + 1], r.shuffle(steps.filter((_, j) => j !== k + 1 && j !== k)),
        ['Think of the chain: impact → dust → less sunlight → plants → animals.'], steps.map((s, j) => `${j + 1}. ${s}`));
    },
  },
];

function cap(s: string) {
  return s[0].toUpperCase() + s.slice(1);
}
