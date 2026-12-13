import type { Generator } from '../../types';
import { factTF, matchDraft, mcq4, mcqFixed, pickSome, poolMCQ, type Fact, type PoolMCQ } from './scikit';
import { DESERT_EATS, DESERT_NODES, chain, desertWeb, toxinChain } from './scifig';

// Question recipes for Chapter 4 (Ecosystems). Every answer is worked out from the data, never typed by hand.

const T1 = 'sc8-c4-1', T2 = 'sc8-c4-2', T3 = 'sc8-c4-3', T4 = 'sc8-c4-4';

/** Food chains from different ecosystems (all four links real). */
const CHAINS: { place: string; links: string[] }[] = [
  { place: 'the Sonoran Desert', links: ['desert plants', 'grasshopper', 'scorpion', 'elf owl'] },
  { place: 'the Sonoran Desert', links: ['desert plants', 'kangaroo rat', 'rattlesnake', 'hawk'] },
  { place: 'the Sonoran Desert', links: ['desert plants', 'grasshopper', 'roadrunner', 'coyote'] },
  { place: 'a pond', links: ['algae', 'water flea', 'small fish', 'heron'] },
  { place: 'a pond', links: ['pondweed', 'tadpole', 'water beetle', 'frog'] },
  { place: 'an Indian forest', links: ['grass', 'grasshopper', 'frog', 'snake'] },
  { place: 'an Indian forest', links: ['grass', 'grasshopper', 'lizard', 'eagle'] },
  { place: 'the ocean', links: ['phytoplankton', 'krill', 'fish', 'seal'] },
  { place: 'the ocean', links: ['seaweed', 'sea urchin', 'sea otter', 'orca'] },
  { place: 'a garden', links: ['rose bush', 'greenfly', 'ladybird', 'sparrow'] },
  { place: 'a field', links: ['wheat', 'mouse', 'snake', 'hawk'] },
  { place: 'the Arctic', links: ['phytoplankton', 'zooplankton', 'Arctic cod', 'seal'] },
];
const SAME = new Set(['desert plants', 'grass', 'algae', 'phytoplankton', 'zooplankton', 'krill', 'wheat', 'seaweed', 'pondweed', 'greenfly', 'plankton', 'Arctic cod', 'fish', 'small fish', 'big fish']);
/** "frog" → "frogs", "mouse" → "mice", "algae" stays */
const pl = (w: string) => (SAME.has(w) || w.endsWith('s') ? w : w === 'mouse' ? 'mice' : /(sh|ch|x)$/.test(w) ? w + 'es' : w + 's');
const ROLES = ['producer', 'primary consumer', 'secondary consumer', 'tertiary consumer'];

const ADAPT: [string, string][] = [
  ['saguaro cactus', 'thick stem that stores water'],
  ['jackrabbit', 'huge ears that let heat escape'],
  ['kangaroo rat', 'gets its water from seeds'],
  ['elf owl', 'nests in a cool hole in a cactus'],
  ['camel', 'wide feet that do not sink in sand'],
  ['polar bear', 'thick fur and a layer of fat'],
  ['cactus spines', 'lose little water and keep animals off'],
  ['fennec fox', 'comes out at night when it is cool'],
  ['water lily', 'floating leaves that reach the light'],
  ['Arctic hare', 'white fur in winter for camouflage'],
];

const desertName = (id: string) => DESERT_NODES.find((n) => n.id === id)!.name;

const FACTS1: Fact[] = [
  ['The arrow in a food chain shows the direction in which energy flows.', true, 'Energy moves from the food into the animal that eats it.'],
  ['The Sun is the first organism in a food chain.', false, 'The Sun is not an organism. Food chains start with a producer (a plant).'],
  ['A herbivore is a primary consumer.', true, 'Herbivores eat plants (producers), so they are primary consumers.'],
  ['A top predator is eaten by many other animals.', false, 'A top predator is not eaten by any other animal in the food chain.'],
  ['In a food web, one animal can be at more than one level.', true, 'E.g. the roadrunner eats grasshoppers (secondary) and scorpions (tertiary).'],
  ['Kangaroo rats are active during the hottest part of the day.', false, 'They come out at night, when it is cooler, to save water.'],
  ['The saguaro cactus has wide, shallow roots to catch rain quickly.', true, 'Rain soaks only the top of the soil, so shallow wide roots absorb it fast.'],
  ['An adaptation is a feature that helps an organism survive in its habitat.', true, 'That is the meaning of adaptation.'],
  ['A producer makes its own food by photosynthesis.', true, 'Green plants make food using light energy.'],
  ['Prey animals hunt and eat predators.', false, 'It is the other way round: predators hunt and eat prey.'],
];
const FACTS2: Fact[] = [
  ['Temperature is an abiotic factor.', true, 'It is non-living.'],
  ['Disease is an abiotic factor.', false, 'Disease is caused by living microorganisms, so it is biotic.'],
  ['A population contains many different species.', false, 'A population is ONE species. Many species make a community.'],
  ['An ecosystem includes both living and non-living things.', true, 'It is the community plus its surroundings.'],
  ['A coral reef and a rock pool are both ecosystems.', true, 'Ecosystems can be any size.'],
  ['A habitat is a group of animals of the same species.', false, 'A habitat is the PLACE where an organism lives.'],
  ['Organisms in an ecosystem depend on each other.', true, 'For food, shelter, pollination and more — this is interdependence.'],
  ['The amount of light is a biotic factor.', false, 'Light is non-living, so it is abiotic.'],
  ['Competition for food is a biotic factor.', true, 'It involves other living things.'],
];
const FACTS3: Fact[] = [
  ['Invasive species usually have many natural predators in their new home.', false, 'They usually have NO natural predators there — that is why they spread.'],
  ['An invasive species can out-compete native species for food and space.', true, 'Competition is one of the main ways they cause harm.'],
  ['Cane toads successfully controlled beetles on Australian sugar-cane farms.', false, 'They did not control the beetles and became a pest themselves.'],
  ['Rabbits in Australia caused soil erosion by eating too many plants.', true, 'Bare soil is washed or blown away.'],
  ['Water hyacinth can cause fish in a lake to die.', true, 'It blocks light and lowers the oxygen in the water.'],
  ['Buffelgrass helps saguaro cactuses survive fires.', false, 'Buffelgrass makes fires spread; saguaros are not adapted to fire.'],
  ['Invasive species are sometimes brought in on purpose by people.', true, 'E.g. cane toads, rabbits, buffelgrass.'],
  ['An invasive species can bring new diseases to native species.', true, 'Native species may have no protection against them.'],
];
const FACTS4: Fact[] = [
  ['Mercury can build up in fish over time.', true, 'It is not excreted, so it bioaccumulates.'],
  ['The producer in a food chain has the highest concentration of a pesticide.', false, 'The TOP predator has the highest concentration.'],
  ['DDT made the eggshells of some birds of prey thinner.', true, 'Eggs broke before hatching, so populations fell.'],
  ['Bioaccumulation happens because the substance is not broken down or excreted.', true, 'It stays stored in the body, often in fat.'],
  ['A top predator has more poison only because it is the biggest animal.', false, 'It is because it eats MANY prey, each holding poison.'],
  ['Pesticides sprayed on fields can be washed into rivers and lakes.', true, 'Rain carries them into the water.'],
  ['Each animal in a food chain usually eats only one organism from the level below.', false, 'It eats MANY — that is why the poison builds up.'],
];

const WHY3: PoolMCQ[] = [
  ['Why did rabbit numbers grow so fast in Australia?', 'Few predators and they breed quickly', 'They ate the cane toads', 'Australia is too cold for rabbits', 'Farmers fed them every day', 'No natural predators + fast breeding + lots of food.'],
  ['What is a NATIVE species?', 'A species that naturally lives in that area', 'A species brought in by people', 'A species that is extinct', 'Any species that eats plants', 'Native = belongs there naturally.'],
  ['Which is the BEST way to stop invasive species arriving?', 'Check boats, planes and goods for plants and animals', 'Release more predators from other countries', 'Spray all lakes with pesticide', 'Cut down forests', 'Prevention at borders is safest; releasing new species can create new invaders.'],
  ['Why can releasing a new predator to control a pest be risky?', 'The predator may eat native species instead', 'Predators never eat pests', 'Predators make pests breed faster', 'It is always safe', 'The cane toad story: the new animal can become invasive itself.'],
  ['Water hyacinth spreads over a lake. What happens to plants growing under the water?', 'They die because they get no light', 'They grow faster', 'Nothing changes', 'They float to the top', 'No light → no photosynthesis → they die.'],
].map(([q, r, w1, w2, w3, why]) => [q, r, [w1, w2, w3], why] as PoolMCQ);

export const generators: Generator[] = [
  // ======================= 4.1 Food chains and adaptations =======================
  {
    id: 's41-role', topicId: T1, level: 1,
    make(r) {
      const c = r.pick(CHAINS), k = r.int(0, 3), role = k === 3 ? r.pick(['tertiary consumer', 'top predator']) : ROLES[k];
      return mcq4(`Look at this food chain from ${c.place}. Which organism is the **${role}**?`, c.links[k], c.links.filter((_, j) => j !== k),
        [k === 0 ? 'The producer is the plant at the start.' : `Count along the chain: producer, primary, secondary, tertiary.`],
        [`${c.links.map((l, j) => `${l} = ${j === 3 ? 'tertiary consumer (top predator)' : ROLES[j]}`).join('; ')}`], chain(c.links));
    },
  },
  {
    id: 's41-level', topicId: T1, level: 1,
    make(r) {
      const c = r.pick(CHAINS), k = r.int(0, 3);
      return mcqFixed(`In this food chain, what is the **${c.links[k]}**?`, ['Producer', 'Primary consumer', 'Secondary consumer', 'Tertiary consumer'], k,
        ['The first organism is the producer. Count the steps after it.'], [`${c.links[k]} is number ${k + 1} in the chain → ${ROLES[k]}`], chain(c.links, { highlight: k }));
    },
  },
  {
    id: 's41-effect', topicId: T1, level: 2,
    make(r) {
      const c = r.pick(CHAINS), k = r.int(1, 2), up = r.next() < 0.5;
      const target = up ? k - 1 : k + 1; // ask about the prey (goes up) or the predator (goes down)
      const changed = c.links[k], asked = c.links[target];
      return mcqFixed(`In ${c.place}: ${c.links.join(' → ')}. Suddenly most of the **${pl(changed)}** die. What happens to the number of **${pl(asked)}** at first?`, ['It goes up', 'It goes down', 'It stays the same'], up ? 0 : 1,
        [up ? `The ${asked} is eaten by the ${changed}.` : `The ${asked} eats the ${changed}.`],
        [up ? `Fewer ${pl(changed)} eat the ${pl(asked)}, so more of them survive → it goes up.` : `The ${pl(asked)} have less food, so their number goes down.`], chain(c.links, { highlight: k }));
    },
  },
  {
    id: 's41-adapt', topicId: T1, level: 2,
    make(r) {
      const pairs = pickSome(r, ADAPT, 4);
      return matchDraft('Match each organism (or part) to its adaptation.', pairs, ['Think about the problem each one faces: heat, cold, little water, or light.'],
        pairs.map(([a, b]) => `${a} → ${b}`), { left: 'Organism', right: 'Adaptation' });
    },
  },
  {
    id: 's41-web', topicId: T1, level: 2,
    make(r) {
      const eaters = [...new Set(DESERT_EATS.map(([, e]) => e))];
      const who = r.pick(eaters);
      const food = DESERT_EATS.filter(([, e]) => e === who).map(([fd]) => fd);
      const askFood = r.next() < 0.6;
      if (askFood) {
        const right = r.pick(food);
        const wrong = DESERT_NODES.map((n) => n.id).filter((id) => id !== who && !food.includes(id));
        return mcq4(`Use the food web. Which of these does the **${desertName(who)}** eat?`, desertName(right), r.shuffle(wrong).map(desertName),
          [`Find the arrows pointing INTO the ${desertName(who)}.`], [`Arrows into the ${desertName(who)} come from: ${food.map(desertName).join(', ')}`], desertWeb(who));
      }
      // which animal eats X?
      const prey = r.pick(DESERT_NODES.filter((n) => DESERT_EATS.some(([fd]) => fd === n.id)).map((n) => n.id));
      const eatersOf = DESERT_EATS.filter(([fd]) => fd === prey).map(([, e]) => e);
      const right = r.pick(eatersOf);
      const wrong = DESERT_NODES.map((n) => n.id).filter((id) => id !== prey && !eatersOf.includes(id));
      return mcq4(`Use the food web. Which animal eats the **${desertName(prey)}**?`, desertName(right), r.shuffle(wrong).map(desertName),
        [`Find the arrows coming OUT of the ${desertName(prey)}.`], [`Arrows from the ${desertName(prey)} go to: ${eatersOf.map(desertName).join(', ')}`], desertWeb(prey));
    },
  },
  { id: 's41-tf', topicId: T1, level: 1, make: (r) => factTF(r, FACTS1, 'Think about food chains, arrows and desert adaptations.') },

  // ======================= 4.2 Different ecosystems =======================
  {
    id: 's42-biotic', topicId: T2, level: 1,
    make(r) {
      const items: [string, boolean][] = [['temperature', false], ['amount of rainfall', false], ['light intensity', false], ['soil type', false], ['wind', false], ['oxygen in the water', false], ['pH of the soil', false], ['salt in the water', false],
        ['predators', true], ['disease', true], ['competition for food', true], ['number of food plants', true], ['parasites', true], ['pollinating insects', true], ['decomposers in the soil', true]];
      const [it, bio] = r.pick(items);
      return mcqFixed(`Is **${it}** a biotic or an abiotic factor?`, ['Biotic (living)', 'Abiotic (non-living)'], bio ? 0 : 1,
        ['Biotic = to do with living things. Abiotic = non-living.'], [`${it} is ${bio ? 'to do with living things → biotic' : 'non-living → abiotic'}`]);
    },
  },
  {
    id: 's42-which', topicId: T2, level: 1,
    make(r) {
      const places: [string, string[]][] = [['pond', ['frogs', 'water beetles', 'pondweed']], ['coral reef', ['clownfish', 'sea turtles', 'corals']], ['forest', ['deer', 'oak trees', 'woodpeckers']], ['desert', ['kangaroo rats', 'saguaro cactuses', 'rattlesnakes']], ['grassland', ['zebras', 'lions', 'grasses']], ['rock pool', ['crabs', 'sea anemones', 'limpets']]];
      const [place, sp] = r.pick(places), s = r.pick(sp);
      const opts = { population: `all the ${s} in the ${place}`, community: `all the living things in the ${place}`, habitat: `the ${place}, where the ${s} are found`, ecosystem: `all the living things in the ${place} and their surroundings` };
      const ask = r.pick(Object.keys(opts) as (keyof typeof opts)[]);
      return mcq4(`Which of these describes ${ask === 'ecosystem' ? 'an' : 'a'} **${ask}**?`, opts[ask], (Object.keys(opts) as (keyof typeof opts)[]).filter((k) => k !== ask).map((k) => opts[k]),
        ['Population = one species. Community = all species. Habitat = a place. Ecosystem = living + non-living.'], [`"${opts[ask]}" is ${ask === 'ecosystem' ? 'an' : 'a'} ${ask}.`]);
    },
  },
  {
    id: 's42-terms', topicId: T2, level: 2,
    make(r) {
      const pool: [string, string][] = [['habitat', 'the place where an organism lives'], ['population', 'one species in an area'], ['community', 'all the species in an area'], ['ecosystem', 'living things + their surroundings'], ['producer', 'makes its own food'], ['consumer', 'gets energy by eating others'], ['predator', 'hunts and eats animals'], ['adaptation', 'a feature that helps survival'], ['abiotic factor', 'a non-living condition']];
      const pairs = pickSome(r, pool, 4);
      return matchDraft('Match each word to its meaning.', pairs, ['Start with the words you are surest of.'], pairs.map(([a, b]) => `${a} → ${b}`), { left: 'Word', right: 'Meaning' });
    },
  },
  { id: 's42-tf', topicId: T2, level: 1, make: (r) => factTF(r, FACTS2, 'Biotic = living, abiotic = non-living. Population = one species.') },

  // ======================= 4.3 Intruders =======================
  {
    id: 's43-grow', topicId: T3, level: 2,
    make(r) {
      const [sp, verb] = r.pick([['rabbits', 'released'], ['cane toads', 'released'], ['grey squirrels', 'set free'], ['goats', 'left on an island']] as [string, string][]);
      const n0 = r.pick([10, 12, 15, 20, 24, 25, 30]), mult = r.pick([2, 2, 2, 3]), k = mult === 3 ? r.int(2, 4) : r.int(3, 6);
      const v = n0 * mult ** k;
      const steps = Array.from({ length: k + 1 }, (_, i) => n0 * mult ** i);
      return {
        type: 'input', suffix: sp,
        prompt: `${n0} ${sp} were ${verb} in a place with no predators. Their number **${mult === 2 ? 'doubles' : 'triples'}** every year. How many will there be after ${k} years?`,
        answer: { kind: 'number', value: v },
        hints: [`Multiply by ${mult} once for each year.`, `${steps.slice(0, 3).join(' → ')} → …`],
        solution: [steps.join(' → '), `Or ${n0} × ${mult}^${k} = ${v}`, 'With no predators, numbers can grow this fast — that is why invasive species are a problem.'],
      };
    },
  },
  { id: 's43-why', topicId: T3, level: 1, make: (r) => poolMCQ(r, WHY3, 'Think about predators, competition and what each species needs.') },
  { id: 's43-tf', topicId: T3, level: 1, make: (r) => factTF(r, FACTS3, 'Remember the cane toad, rabbit, water hyacinth and buffelgrass stories.') },

  // ======================= 4.4 Bioaccumulation =======================
  {
    id: 's44-conc', topicId: T4, level: 2,
    make(r) {
      const sets = [['plankton', 'small fish', 'big fish'], ['water plants', 'snails', 'ducks'], ['algae', 'shrimps', 'fish'], ['grass seeds', 'mice', 'owl']];
      const [a, b, c] = r.pick(sets);
      const dose = r.pick([1, 2, 3, 5]), nb = r.pick([10, 20, 25, 50, 100]), nc = r.pick([5, 10, 20, 30]);
      const mid = dose * nb, top = mid * nc;
      return {
        type: 'input', suffix: 'units',
        prompt: `Each of the **${a}** contains ${dose} unit${dose > 1 ? 's' : ''} of a pesticide. One of the **${b}** eats ${nb} ${a}. One of the **${c}** eats ${nc} ${b}. None of the pesticide leaves their bodies. How many units are in ONE ${c.replace(/s$/, '')}?`,
        answer: { kind: 'number', value: top },
        hints: [`First: units in one of the ${b} = ${nb} × ${dose}.`, `Then multiply by ${nc}.`],
        solution: [`One of the ${b}: ${nb} × ${dose} = ${mid} units`, `One ${c.replace(/s$/, '')}: ${nc} × ${mid} = ${top} units`, 'The amount gets bigger at each step — bioaccumulation.'],
        figure: toxinChain([{ name: a, count: `${dose} each`, dose: 1 }, { name: b, count: `eats ${nb} → ?`, dose: 4 }, { name: c, count: `eats ${nc} → ?`, dose: 12 }]),
      };
    },
  },
  {
    id: 's44-most', topicId: T4, level: 1,
    make(r) {
      const c = r.pick(CHAINS), most = r.next() < 0.65;
      const k = most ? 3 : 0;
      return mcq4(`A poison that is not broken down gets into this food chain. Which organism will have the **${most ? 'highest' : 'lowest'}** concentration of it?`, c.links[k], c.links.filter((_, j) => j !== k),
        ['The poison builds up at each step of the chain.'], [most ? `The ${c.links[3]} is the top predator: it eats many animals that each contain poison.` : `The ${c.links[0]} ${SAME.has(c.links[0]) ? 'are' : 'is'} the producer, at the start — the build-up has not begun.`], chain(c.links));
    },
  },
  { id: 's44-tf', topicId: T4, level: 1, make: (r) => factTF(r, FACTS4, 'The poison is not removed, and each animal eats many from the level below.') },
];
