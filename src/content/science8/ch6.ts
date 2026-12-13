import type { Card, LessonBlock, Question } from '../../types';
import { inTopic, mcq, num, tf } from '../helpers';
import { match, word, write } from './scikit';
import { asteroidBelt, filters, galaxies, glassBlock, lightMix, meteor, mirror, prism } from './scifig';

// Chapter 6 — Light (and galaxies, rocks in space). Written in our own words to match the topics of the Learner's Book.

const RED = { name: 'red', hex: '#ef4444' }, GREEN = { name: 'green', hex: '#22c55e' };

export const lessons: Record<string, LessonBlock[]> = {
  // ---------------------------------------------------------------- 6.1
  'sc8-c6-1': [
    { type: 'text', text: 'Light travels in **straight lines**. When light hits a surface it can be **reflected** (bounce off), **absorbed**, or **transmitted** (go through).\n\nTo draw reflection we use:\n- the **incident ray** — the ray coming in to the mirror,\n- the **reflected ray** — the ray going away,\n- the **normal** — a dashed line drawn at **90°** to the mirror where the ray hits it.\n\nBoth angles are measured **from the normal**, not from the mirror.' },
    { type: 'figure', svg: mirror({ i: 40 }), caption: 'Angle of incidence = angle of reflection (here both are 40°)' },
    { type: 'text', text: '**The law of reflection:** the angle of incidence **equals** the angle of reflection.\n\ni = r' },
    { type: 'example', title: 'Using the law', problem: 'A ray hits a mirror. The angle between the ray and the **mirror surface** is 25°. What is the angle of reflection?', steps: ['Angles are measured from the normal, which is at 90° to the mirror.', 'Angle of incidence = 90° − 25° = 65°', 'Angle of reflection = angle of incidence = **65°**'] },
    { type: 'text', text: '**Images in a plane (flat) mirror** are:\n- the **same size** as the object,\n- the **same distance behind** the mirror as the object is in front,\n- the **right way up**,\n- **laterally inverted** (left and right are swapped — that is why AMBULANCE is written backwards on the front of ambulances),\n- **virtual** — the light does not really come from behind the mirror, so the image cannot be caught on a screen.' },
    { type: 'example', title: 'How far away is the image?', problem: 'Riya stands 2 m in front of a mirror. How far is she from her image?', steps: ['The image is 2 m behind the mirror.', 'Distance from Riya to her image = 2 + 2 = **4 m**'] },
    { type: 'text', text: '**Smooth and rough surfaces:**\n- A smooth, shiny surface (mirror, still water) gives **regular (specular) reflection**: parallel rays stay parallel, so you see a clear image.\n- A rough surface (paper, wall) gives **diffuse reflection**: rays scatter in all directions, so there is no image. Each tiny part still obeys the law of reflection!' },
    { type: 'tip', text: 'A **periscope** uses two mirrors at 45° to let you see over a wall. Each mirror turns the light through 90°.' },
    { type: 'mistake', text: 'Do not measure the angle between the ray and the mirror. Always measure from the **normal**.' },
  ],
  // ---------------------------------------------------------------- 6.2
  'sc8-c6-2': [
    { type: 'text', text: '**Refraction** is the bending of light when it passes from one transparent material (medium) into another, like from air into water or glass.\n\nIt happens because light **changes speed**:\n- light is fastest in air (and fastest of all in a vacuum),\n- slower in water,\n- slower still in glass.\n\nThe more **optically dense** the material, the slower light travels in it.' },
    { type: 'text', text: 'The rules (always compared with the **normal**):\n- Going into a **denser** material (air → glass), light **slows down** and bends **towards** the normal.\n- Going into a **less dense** material (glass → air), light **speeds up** and bends **away from** the normal.\n- A ray travelling **along the normal** (hitting the surface at 90°) changes speed but does **not bend**.' },
    { type: 'figure', svg: glassBlock({ i: 45 }), caption: 'Through a glass block: bends towards the normal going in, away from it coming out. The ray leaves parallel to the way it came in.' },
    { type: 'example', title: 'Why does a pencil look bent in water?', problem: 'A pencil is put in a glass of water. Explain why it looks bent at the water surface.', steps: ['Light from the part under water travels from water into air.', 'It speeds up and bends away from the normal at the surface.', 'Your brain thinks light travels in straight lines, so it traces the ray back to the wrong place.', 'So the underwater part appears in a different position → the pencil looks bent.'] },
    { type: 'text', text: 'Refraction also makes **swimming pools look shallower** than they really are, and it lets **lenses** (in glasses, cameras and your eye) focus light.' },
    { type: 'tip', text: 'Remember **DST**: into something **D**enser → **S**lower → bends **T**owards the normal. Coming out: faster → bends away.' },
    { type: 'mistake', text: 'Refraction is not the same as reflection. Reflection = bouncing back; refraction = bending as light goes **through** into a new material.' },
  ],
  // ---------------------------------------------------------------- 6.3
  'sc8-c6-3': [
    { type: 'text', text: '**White light** (like sunlight) is really a **mixture** of many colours.\n\nA **prism** (a triangular glass block) splits white light into its colours. This is called **dispersion**. The band of colours is called a **spectrum**.\n\nIt happens because each colour is **refracted by a different amount**:\n- **violet** light is bent (refracted) the **most**,\n- **red** light is bent the **least**.' },
    { type: 'figure', svg: prism(), caption: 'Dispersion: red is bent least, violet is bent most' },
    { type: 'text', text: 'The colours of the spectrum, in order:\n**Red, Orange, Yellow, Green, Blue, Indigo, Violet**\nA way to remember: **ROY G BIV** (or "**R**ichard **O**f **Y**ork **G**ave **B**attle **I**n **V**ain").\n\nIsaac Newton showed that a second prism, turned the other way, can **join the colours back** into white light — so the colours were in the white light all along, not added by the glass.' },
    { type: 'example', title: 'How is a rainbow made?', problem: 'Explain how a rainbow forms.', steps: ['Sunlight (white light) enters raindrops.', 'Each drop refracts the light, and each colour bends by a different amount (dispersion).', 'The light reflects off the back of the drop and is refracted again as it leaves.', 'So the colours spread out and we see a spectrum — a rainbow. The Sun must be **behind** you.'] },
    { type: 'tip', text: 'Red is on the **outside** (top) of a rainbow and violet on the **inside**.' },
    { type: 'mistake', text: 'The prism does not "colour" the light. The colours were already in the white light; the prism only separates them.' },
  ],
  // ---------------------------------------------------------------- 6.4
  'sc8-c6-4': [
    { type: 'text', text: 'The **primary colours of light** are **red**, **green** and **blue**. Mixing coloured **lights** (adding them) gives:\n- red + green = **yellow**\n- red + blue = **magenta**\n- green + blue = **cyan**\n- red + green + blue = **white**\nYellow, magenta and cyan are the **secondary colours** of light.' },
    { type: 'figure', svg: lightMix(), caption: 'Adding coloured lights. (Paints work differently — this is for LIGHT.)' },
    { type: 'text', text: '**Coloured filters** let through (transmit) only their own colour and **absorb** the rest.\n- White light through a **red filter** → only red light comes out.\n- Red light through a **green filter** → nothing comes out (black), because the green filter absorbs red.' },
    { type: 'figure', svg: filters([RED, GREEN], null), caption: 'Red then green filter: the green filter absorbs all the red light, so no light gets through.' },
    { type: 'text', text: '**Coloured objects** reflect their own colour and absorb the others.\n- A red ball in white light reflects red → looks **red**.\n- A **white** object reflects **all** colours → it looks the colour of the light shining on it.\n- A **black** object absorbs **all** colours → it always looks black.\n- A red ball in **green** light: there is no red light to reflect, and it absorbs green → it looks **black**.' },
    { type: 'example', title: 'What colour will it look?', problem: 'A footballer wears a white shirt with blue shorts. What colours do they look under red light?', steps: ['Shirt: white reflects every colour, so it reflects the red light → **red**.', 'Shorts: blue reflects only blue; there is no blue in red light, and red is absorbed → **black**.'] },
    { type: 'tip', text: 'Ask two questions: (1) Which colours are in the light? (2) Which of those can the object reflect (or the filter let through)? If none → black.' },
    { type: 'mistake', text: 'Mixing red and green PAINT gives a muddy brown, but mixing red and green LIGHT gives yellow. In this chapter we mix light.' },
  ],
  // ---------------------------------------------------------------- 6.5
  'sc8-c6-5': [
    { type: 'text', text: 'A **galaxy** is a huge group of **stars**, together with **gas**, **dust** and **planets**, all held together by **gravity**.\n\n- Our Sun is one star in the **Milky Way** galaxy, which contains hundreds of billions of stars.\n- The Milky Way is a **spiral** galaxy. On a dark night you can see part of it as a pale band across the sky.\n- There are **billions of galaxies** in the Universe.' },
    { type: 'figure', svg: galaxies(), caption: 'The three main shapes of galaxy' },
    { type: 'text', text: 'Types of galaxy:\n- **Spiral**: a bright centre with arms curling out from it (like the Milky Way and Andromeda). Some have a bar across the middle (barred spiral).\n- **Elliptical**: smooth, oval or round, with little gas and dust, and mostly old stars.\n- **Irregular**: no clear shape.\n\nThe nearest large galaxy to us is **Andromeda**, about 2.5 million light-years away.' },
    { type: 'text', text: 'Distances in space are so big that we use **light-years**.\n- A **light-year** is the **distance** light travels in one year — about **9.5 million million km** (9.5 trillion km).\n- It is a unit of **distance**, not time!\n- Light from a star 100 light-years away left it 100 years ago: we see the star as it **was** then.' },
    { type: 'example', title: 'Looking into the past', problem: 'The Andromeda galaxy is about 2.5 million light-years away. What does this tell us about the light we see from it?', steps: ['Light takes 1 year to travel 1 light-year.', 'So the light left Andromeda about **2.5 million years ago**.', 'We see Andromeda as it was 2.5 million years ago.'] },
    { type: 'mistake', text: 'A galaxy is not the same as the Solar System. The Solar System is ONE star (the Sun) and its planets; a galaxy has billions of stars.' },
  ],
  // ---------------------------------------------------------------- 6.6
  'sc8-c6-6': [
    { type: 'text', text: 'Besides planets and moons, the Solar System contains many rocks:\n- **Asteroids**: rocky objects that orbit the Sun. Most are in the **asteroid belt** between **Mars and Jupiter**. They range from a few metres to hundreds of kilometres across.\n- **Meteoroids**: small pieces of rock or metal travelling through space.\n- **Comets**: lumps of ice and dust; near the Sun they heat up and form a glowing tail that points **away** from the Sun.' },
    { type: 'figure', svg: asteroidBelt(), caption: 'The asteroid belt lies between Mars and Jupiter' },
    { type: 'text', text: 'When a meteoroid enters Earth\'s **atmosphere**, friction with the air makes it so hot that it glows. The streak of light is a **meteor** (a "shooting star"). Most burn up completely. A piece that survives and lands on the ground is a **meteorite**.' },
    { type: 'figure', svg: meteor(), caption: 'Meteoroid (in space) → meteor (light in the sky) → meteorite (on the ground)' },
    { type: 'text', text: '**Asteroid collisions with Earth.** Large asteroids have hit the Earth in the past:\n- The impact makes a **crater** and throws huge amounts of **dust and rock** into the air.\n- Dust spreads round the world and **blocks sunlight** for months or years.\n- The Earth gets **colder** (climate change) and plants cannot photosynthesise well, so food chains collapse.\n- This can cause **mass extinctions**: about **66 million years ago** an asteroid about 10 km wide hit Mexico (Chicxulub crater), and most dinosaurs died out.\n\nThe Moon has many craters because it has **no atmosphere** to burn up rocks and no weather to wear the craters away.' },
    { type: 'example', title: 'Why did the dinosaurs die out?', problem: 'Explain how an asteroid hitting the Earth could cause many species to become extinct.', steps: ['The impact threw dust and gas high into the atmosphere.', 'The dust blocked sunlight → the climate got much colder and darker.', 'Plants could not photosynthesise, so they died.', 'Herbivores lost their food, then carnivores lost theirs → many species died out (mass extinction).'] },
    { type: 'tip', text: 'Meteor**oid** = in space (**o**ut there). Meteor = the light. Meteor**ite** = on the ground (it **lands**… like a **site**).' },
    { type: 'mistake', text: 'A meteor is not a falling star — it is a small rock burning up in our atmosphere, much closer than any star.' },
  ],
};

export const questions: Question[] = [
  // ---------------------------------------------------------------- 6.1
  ...inTopic('sc8-c6-1', [
    word('q1', 1, 'The line drawn at 90° to a mirror, where a ray hits it, is called the ______.', ['normal', 'the normal'], ['It is drawn dashed.'], ['The **normal**.']),
    num('q2', 1, 'A ray hits a plane mirror with an angle of incidence of 35°. What is the angle of reflection?', 35, ['Law of reflection: i = r'], ['Angle of reflection = angle of incidence = 35°'], { suffix: '°' }),
    tf('q3', 1, 'The image in a plane mirror is the same size as the object.', true, ['Think about looking at yourself in a mirror.'], ['Plane mirror images are the same size → True']),
    mcq('q4', 2, 'Why is AMBULANCE written backwards on the front of an ambulance?', ['So drivers read it correctly in their mirrors', 'Because it looks nicer', 'So it can be seen at night', 'Because of refraction'], 0, ['What happens to writing in a mirror?'], ['A mirror image is laterally inverted, so the reversed word looks correct in a mirror.']),
    mcq('q5', 2, 'Why can you see your face in a mirror but not in a sheet of white paper?', ['The mirror is smooth so reflection is regular; the paper scatters light', 'The paper absorbs all the light', 'The mirror makes its own light', 'Paper refracts the light'], 0, ['Think smooth vs rough.'], ['Smooth surface → regular reflection → clear image. Rough paper → diffuse reflection → no image.']),
    num('q6', 2, 'A ray makes an angle of 30° with the mirror surface. What is the angle of reflection?', 60, ['Angles are measured from the NORMAL.', 'The normal is at 90° to the mirror.'], ['Angle of incidence = 90° − 30° = 60°', 'Angle of reflection = 60°'], { suffix: '°' }),
    match('q7', 1, 'Label the diagram: match each letter to its name.', [['A', 'incident ray'], ['B', 'reflected ray'], ['C', 'normal'], ['D', 'mirror']], ['The normal is the dashed line.'], ['A → incident ray, B → reflected ray, C → normal, D → mirror'], { figure: mirror({ i: 35, letters: true, values: false }), left: 'Letter', right: 'Name' }),
    write('q8', 2, 3, 'State the law of reflection and draw a labelled diagram showing it.', 'Law of reflection: the angle of incidence is equal to the angle of reflection (both measured from the normal).\nDiagram: a plane mirror; a dashed normal at 90° to the mirror; the incident ray coming in with an arrow towards the mirror; the reflected ray going out with an arrow; angles i and r marked between each ray and the normal, i = r.', ['Labels to include: mirror, normal, incident ray, reflected ray, angle i, angle r.']),
    write('q9', 3, 4, 'List **four** properties of the image formed in a plane mirror.', '1. It is the same size as the object.\n2. It is the same distance behind the mirror as the object is in front.\n3. It is upright (the right way up).\n4. It is laterally inverted (left and right swapped).\n(Also: it is virtual — it cannot be shown on a screen.)', ['Think: size, distance, which way up, left/right, real or virtual.']),
  ]),
  // ---------------------------------------------------------------- 6.2
  ...inTopic('sc8-c6-2', [
    word('q1', 1, 'The bending of light as it passes from one material into another is called ______.', ['refraction'], ['Not reflection!'], ['**Refraction**.']),
    mcq('q2', 1, 'Light goes from air into glass at an angle. Which way does it bend?', ['Towards the normal', 'Away from the normal', 'It does not bend', 'It reflects back'], 0, ['Glass is denser than air, so light slows down.'], ['Slows down in glass → bends towards the normal.'], { figure: glassBlock({ i: 50 }) }),
    tf('q3', 1, 'Light travels faster in glass than in air.', false, ['Which is more optically dense?'], ['Light is SLOWER in glass than in air → False']),
    tf('q4', 2, 'A ray of light that hits a glass block along the normal does not bend.', true, ['What if the ray hits the surface at exactly 90°?'], ['Along the normal it changes speed but does not change direction → True']),
    mcq('q5', 2, 'Why does a swimming pool look shallower than it really is?', ['Light from the bottom refracts away from the normal as it leaves the water', 'Water reflects all the light', 'Light travels faster in water', 'The pool walls are curved'], 0, ['Light from the bottom travels from water into air.'], ['It speeds up and bends away from the normal, so the bottom appears higher than it really is.']),
    match('q6', 2, 'Label the diagram of light passing through a glass block.', [['A', 'incident ray'], ['B', 'refracted ray'], ['C', 'emergent ray'], ['D', 'normal']], ['The ray inside the glass is the refracted ray. The ray that comes out is the emergent ray.'], ['A → incident ray, B → refracted ray (inside the glass), C → emergent ray, D → normal'], { figure: glassBlock({ i: 45, letters: true }), left: 'Letter', right: 'Name' }),
    write('q7', 2, 3, 'Explain why light bends when it goes from air into water.', 'Water is more optically dense than air, so light travels more slowly in water. When a ray enters the water at an angle, it slows down and changes direction, bending towards the normal. This is called refraction.', ['Use: speed, denser, towards the normal, refraction.']),
    write('q8', 3, 4, 'A coin at the bottom of a cup cannot be seen from the side. When water is poured into the cup, the coin becomes visible. Explain why.', 'Light from the coin travels in a straight line and is blocked by the side of the cup, so it cannot reach the eye. When water is added, light from the coin passes from water into air at the surface. It speeds up and bends away from the normal (refraction), so it is bent over the rim of the cup and reaches the eye. The coin appears higher than it really is.', ['Without water: light travels in straight lines.', 'With water: what happens at the water surface?']),
  ]),
  // ---------------------------------------------------------------- 6.3
  ...inTopic('sc8-c6-3', [
    word('q1', 1, 'Splitting white light into its colours is called ______.', ['dispersion'], ['It "disperses" (spreads out) the colours.'], ['**Dispersion**.']),
    mcq('q2', 1, 'Which colour of light is refracted (bent) the MOST by a prism?', ['violet', 'red', 'green', 'yellow'], 0, ['It is at the end of ROY G BIV.'], ['Violet bends the most; red bends the least.'], { figure: prism({ names: false }) }),
    word('q3', 1, 'Fill in the missing colour of the spectrum: red, orange, yellow, ______, blue, indigo, violet.', ['green'], ['ROY G BIV'], ['**Green**.']),
    tf('q4', 2, 'A prism adds colours to white light.', false, ['Where were the colours before the prism?'], ['The colours were already mixed in the white light; the prism only separates them → False']),
    mcq('q5', 2, 'What acts like millions of tiny prisms to make a rainbow?', ['raindrops', 'clouds', 'the Sun', 'the wind'], 0, ['Rainbows appear when the Sun shines during rain.'], ['Raindrops refract and disperse sunlight.']),
    write('q6', 2, 3, 'Explain why a prism splits white light into a spectrum.', 'White light is a mixture of different colours. When it enters and leaves the prism it is refracted. Each colour is refracted by a different amount — violet the most and red the least — so the colours spread out (dispersion) and form a spectrum.', ['Use: mixture, refracted, different amounts, red least, violet most.']),
    write('q7', 3, 4, 'Describe how Newton showed that white light is made of colours, not coloured by the glass.', 'Newton passed white light through a prism and got a spectrum. He then put a second prism, turned the other way up, in the path of the colours. The second prism joined the colours back together into white light. This showed the colours were already in the white light and the glass had only separated them.', ['He used TWO prisms.']),
  ]),
  // ---------------------------------------------------------------- 6.4
  ...inTopic('sc8-c6-4', [
    mcq('q1', 1, 'Which three are the primary colours of LIGHT?', ['red, green and blue', 'red, yellow and blue', 'cyan, magenta and yellow', 'red, orange and yellow'], 0, ['Not the same as paint primaries!'], ['Red, green and blue light.']),
    word('q2', 1, 'Red light + green light = ______ light.', ['yellow'], ['Look at where red and green overlap.'], ['Red + green = **yellow**.'], lightMix({ hide: true })),
    mcq('q3', 2, 'A red rose is lit by blue light only. What colour does it look?', ['black', 'red', 'blue', 'purple'], 0, ['A red object can only reflect red light.'], ['There is no red light to reflect; it absorbs blue → black.']),
    mcq('q4', 2, 'White light shines through a red filter and then a green filter. What comes out?', ['no light (black)', 'yellow light', 'red light', 'green light'], 0, ['What colour leaves the red filter? Can it pass the green filter?'], ['Only red leaves the red filter; the green filter absorbs red → nothing gets through.'], { figure: filters([RED, GREEN], null) }),
    tf('q5', 1, 'A white object reflects all colours of light.', true, ['Why does white paper look white in sunlight?'], ['White reflects every colour → True']),
    tf('q6', 2, 'A black object reflects all colours of light.', false, ['Black is the opposite of white.'], ['Black absorbs all colours → False']),
    match('q7', 2, 'Match each mix of coloured LIGHTS to the colour it makes.', [['red + green', 'yellow'], ['red + blue', 'magenta'], ['green + blue', 'cyan'], ['red + green + blue', 'white']], ['Use the three-circle diagram.'], ['red+green → yellow; red+blue → magenta; green+blue → cyan; all three → white']),
    write('q8', 2, 3, 'Explain why a green leaf looks green in white light but black in red light.', 'In white light the leaf reflects green light and absorbs all the other colours, so it looks green. Red light contains no green, so the leaf has no green to reflect, and it absorbs the red light. No light is reflected, so it looks black.', ['What does a green object reflect? What is in red light?']),
    write('q9', 3, 4, 'Ana wears a white T-shirt, red shorts and a blue cap on a stage lit only by red light. What colour does each item look? Explain your answers.', 'T-shirt: red — white reflects all colours, so it reflects the red light.\nShorts: red — red objects reflect red light.\nCap: black — a blue object only reflects blue; there is no blue in the light and it absorbs red, so no light is reflected.', ['For each: which colours can it reflect, and are any of them in red light?']),
  ]),
  // ---------------------------------------------------------------- 6.5
  ...inTopic('sc8-c6-5', [
    word('q1', 1, 'Our galaxy is called the ______.', ['Milky Way', 'the Milky Way', 'milky way'], ['You can see it as a pale band across a dark sky.'], ['The **Milky Way**.']),
    mcq('q2', 1, 'What shape is the Milky Way?', ['spiral', 'elliptical', 'irregular', 'square'], 0, ['It has arms curling out from the centre.'], ['The Milky Way is a spiral galaxy.']),
    mcq('q3', 1, 'What holds a galaxy together?', ['gravity', 'magnetism', 'light', 'wind'], 0, ['The same force that keeps the Moon in orbit.'], ['Gravity holds the stars, gas and dust together.']),
    tf('q4', 2, 'A light-year is a unit of time.', false, ['It is how far light goes in a year.'], ['A light-year is a DISTANCE → False']),
    match('q5', 1, 'Match each galaxy in the picture to its type.', [['A', 'spiral'], ['B', 'elliptical'], ['C', 'irregular']], ['Arms → spiral; smooth oval → elliptical; no shape → irregular.'], ['A → spiral, B → elliptical, C → irregular'], { figure: galaxies({ letters: true }), left: 'Galaxy', right: 'Type' }),
    mcq('q6', 2, 'A galaxy is 10 million light-years away. When did the light we see from it set off?', ['10 million years ago', '10 million days ago', 'Just now', '10 years ago'], 0, ['Light takes one year to travel one light-year.'], ['10 million light-years → the light left 10 million years ago.']),
    write('q7', 2, 2, 'What is a galaxy? Name the galaxy we live in.', 'A galaxy is a huge group of billions of stars, together with gas, dust and planets, held together by gravity. We live in the Milky Way galaxy.', ['Say what it contains and what holds it together.']),
    write('q8', 3, 4, 'Describe the differences between spiral, elliptical and irregular galaxies.', 'Spiral: a bright central bulge with arms curling out from it, containing lots of gas and dust where new stars form (e.g. the Milky Way, Andromeda).\nElliptical: smooth and oval or round, no arms, little gas and dust, mostly old stars.\nIrregular: no definite shape.', ['Describe the shape of each, and one more fact for spiral and elliptical.']),
  ]),
  // ---------------------------------------------------------------- 6.6
  ...inTopic('sc8-c6-6', [
    word('q1', 1, 'Most asteroids are found in the asteroid belt between Mars and ______.', ['Jupiter'], ['The largest planet.'], ['Between Mars and **Jupiter**.'], asteroidBelt()),
    mcq('q2', 1, 'What is a meteorite?', ['A piece of space rock that lands on the ground', 'A streak of light in the sky', 'A rock orbiting in the asteroid belt', 'A ball of ice with a tail'], 0, ['It reaches the "site" on the ground.'], ['A meteorite is the part that survives and lands.']),
    match('q3', 1, 'Label the diagram.', [['A', 'meteoroid'], ['B', 'meteor'], ['C', 'meteorite']], ['In space → in the air → on the ground.'], ['A → meteoroid (in space), B → meteor (light in the atmosphere), C → meteorite (on the ground)'], { figure: meteor({ letters: true }), left: 'Letter', right: 'Name' }),
    tf('q4', 1, 'A meteor is a star falling to Earth.', false, ['How far away are stars?'], ['A meteor is a small rock burning up in our atmosphere, not a star → False']),
    mcq('q5', 2, 'Why does the Moon have many more craters than the Earth?', ['It has no atmosphere and no weather to wear craters away', 'It is bigger than the Earth', 'Asteroids are attracted to the Moon', 'The Moon is made of softer rock'], 0, ['What protects the Earth? What wears down old craters on Earth?'], ['No atmosphere to burn up rocks, and no wind or rain to erode the craters.']),
    mcq('q6', 2, 'About how long ago did an asteroid impact help wipe out the dinosaurs?', ['66 million years ago', '66 thousand years ago', '6600 years ago', '6 billion years ago'], 0, ['Millions of years ago.'], ['About 66 million years ago (Chicxulub crater, Mexico).']),
    write('q7', 2, 3, 'Explain the difference between a meteoroid, a meteor and a meteorite.', 'A meteoroid is a small piece of rock or metal travelling through space. When it enters the Earth\'s atmosphere it heats up and glows; the streak of light is called a meteor. If part of it survives and lands on the ground, that piece is called a meteorite.', ['Where is each one: space, sky, ground?']),
    write('q8', 3, 5, 'Describe how a large asteroid hitting the Earth could cause climate change and a mass extinction.', 'The impact makes a huge crater and throws enormous amounts of dust, rock and gas into the atmosphere. The dust spreads around the Earth and blocks sunlight for a long time, so the Earth becomes darker and colder (climate change). Plants cannot photosynthesise well and die. Herbivores lose their food and die, then the carnivores that eat them die too. Many species die out — a mass extinction, like the dinosaurs about 66 million years ago.', ['Dust → sunlight → temperature → plants → food chains.']),
  ]),
];

export const cards: Card[] = [
  { front: 'Law of reflection', back: 'Angle of incidence = angle of reflection, both measured from the **normal**.' },
  { front: 'Normal', back: 'A line at **90°** to the surface where the ray hits it (drawn dashed).' },
  { front: 'Plane mirror image', back: 'Same size, same distance behind, upright, **laterally inverted**, virtual.' },
  { front: 'Regular vs diffuse reflection', back: 'Smooth surface → rays stay parallel → clear image. Rough surface → rays scatter → no image.' },
  { front: 'Refraction', back: 'Light bends when it changes speed going into a new material.' },
  { front: 'Into glass / out of glass', back: 'Into denser: slows, bends **towards** the normal. Out: speeds up, bends **away**. Along the normal: no bend.' },
  { front: 'Dispersion', back: 'A prism splits white light into a spectrum because each colour is refracted differently. **Violet** most, **red** least.' },
  { front: 'Spectrum order', back: 'Red, Orange, Yellow, Green, Blue, Indigo, Violet — **ROY G BIV**.' },
  { front: 'Primary colours of light', back: 'Red, green, blue. R+G = yellow, R+B = magenta, G+B = cyan, all three = white.' },
  { front: 'Filters and objects', back: 'A filter **transmits** its own colour; an object **reflects** its own colour. Everything else is absorbed. Nothing left → black.' },
  { front: 'Galaxy', back: 'Billions of stars + gas + dust + planets, held by **gravity**. Ours: the Milky Way (spiral).' },
  { front: 'Types of galaxy', back: 'Spiral (arms), elliptical (smooth oval), irregular (no shape).' },
  { front: 'Light-year', back: 'The **distance** light travels in a year, about 9.5 trillion km.' },
  { front: 'Asteroid belt', back: 'Between **Mars and Jupiter**.' },
  { front: 'Meteoroid · meteor · meteorite', back: 'Rock in space · streak of light in the atmosphere · rock that lands on the ground.' },
  { front: 'Asteroid impact', back: 'Dust blocks sunlight → colder climate → plants die → food chains collapse → mass extinction (dinosaurs, 66 million years ago).' },
];
