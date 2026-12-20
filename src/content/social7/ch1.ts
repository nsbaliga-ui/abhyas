import type { Card, Generator, LessonBlock, Question } from '../../types';
import { months, stack, table } from './figs';
import { bank, fib, fibGen, firstGen, matchGen, mc, mcGen, mt, oddGen, pairGen, tfGen, wr, yes, type Pair } from './kit';

// Chapter 1 — The Story of Indian Farming. Written in our own words; the book is used only for facts and scope.

export const lessons: Record<string, LessonBlock[]> = {
  // ---------------------------------------------------------------- 1.1
  'ss7-c1-1': [
    { type: 'text', text: '**What is agriculture?**\nAgriculture means much more than growing crops. Remember the **4 parts**:\n- **Farming**: preparing soil and growing crops\n- **Animal husbandry**: raising cows, goats, hens and other livestock\n- **Forestry**: growing and looking after trees\n- **Horticulture**: growing fruit, vegetables and flowers\n\nThe word comes from Latin: **agri** = field, **culture** = to cultivate.' },
    { type: 'figure', svg: table(['Special name', 'What it means'], [['Pisciculture', 'Rearing **fish**'], ['Apiculture', 'Keeping **bees**'], ['Intercropping', 'Growing **two or more crops together** in one field'], ['Threshing', 'Separating the **grain** from the stalk or husk'], ['Grafting', '**Joining two plants** so that they grow as one'], ['Domestication', 'Taming wild animals or plants for human use']]), caption: 'Words to learn' },
    { type: 'text', text: '**Farming in India today: 3 numbers to remember**\n- **18%**: a little over 18% of the value of everything India produces in a year (its GDP) comes from agriculture and allied activities (2022–23).\n- **46%**: about 46% of India\'s workers earn their living from it (2022–23).\n- **75%**: more than 75% of the people who work in farming in rural India are **women** (2025). They sow, harvest and thresh.' },
    { type: 'text', text: '**Farming long ago**\n- **Rice** grains have been found in the **Ganga Plain** from as early as the 8th–7th millennium BCE. (A millennium is 1,000 years.)\n- **Barley and millets** were grown at **Mehrgarh** (in Baluchistan) in the 7th millennium BCE.\n- **Harappans** mainly ate **barley and wheat**. Some places also had rice, millets and vegetables.\n- **Animals** such as cattle, sheep, goats, dogs, pigs and fowl were domesticated from about 3500 BCE.\n- At **Kalibangan (Rajasthan)**, crossing lines in the soil show **intercropping** about **2800 BCE**. The same method was still used there in the 1960s!' },
    { type: 'figure', svg: table(['Old text', 'Remember it for'], [['Arthashastra', 'By **Kautilya**: preparing land and seeds, good rainy seasons'], ['Brihatsamhita', 'By **Varahamihira**: describes **grafting**'], ['Vrikshayurveda', 'By **Surapala**: care of seeds, soil and trees, watering'], ['Krishi Parashara', 'Says that a careful, hard-working farmer is rewarded'], ['Amarakosha', 'Lists **12 types** of farm land'], ['Sangam literature', 'Poems of the early **Tamils** that mention farming']]), caption: 'Old Indian texts that talk about farming' },
    { type: 'tip', text: 'The 4 parts of agriculture = **F-A-F-H**: "**F**armers **A**lways **F**eel **H**appy" → **F**arming, **A**nimal husbandry, **F**orestry, **H**orticulture.\n\n**Pisci** = fish (think of the star sign Pisces). **Api** = bees.' },
    { type: 'mistake', text: 'Do not write "agriculture means growing crops". Animals, trees and fruit are part of it too.' },
    { type: 'tip', text: 'Your book prints names with small marks, like Varāhamihira and Arthaśhāstra. Here they are written without the marks. The app marks both ways correct.' },
  ],
  // ---------------------------------------------------------------- 1.2
  'ss7-c1-2': [
    { type: 'text', text: '**Why do different places grow different crops?**\nFour things decide it. Remember **S-C-W-T**:\n- **S**oil: is it rich? does it hold water?\n- **C**limate: how hot, cold, wet or dry is it?\n- **W**ater: rain, rivers, canals, wells\n- **T**errain: flat plain, hill or slope' },
    { type: 'figure', svg: table(['Climate', 'Where in India'], [['Alpine', 'The Himalayas'], ['Temperate', 'The lower Himalayas'], ['Subtropical', 'The northern plains'], ['Arid', 'The Thar Desert'], ['Tropical wet', 'The western coastal strip'], ['Semi-arid', 'The central Deccan Plateau'], ['Tropical', 'Eastern India and the southern peninsula']]), caption: 'The 7 climates of India' },
    { type: 'text', text: '**Agroclimatic zones**\n- India is divided into **15 agroclimatic zones**.\n- Each zone is made by putting together **climate + soil + terrain + plants**.\n- **Why?** It helps the government plan **what, when and how** to grow in each area.\n- Example: the Western Dry Region.' },
    { type: 'figure', svg: table(['', 'Southwest monsoon', 'Northeast monsoon'], [['When?', '**June to September**', '**October to December**'], ['Where?', 'Most of India', 'East and south of India'], ['Helps', 'Kharif crops in the north and centre', 'Crops in the east and south']]), caption: 'Two monsoons' },
    { type: 'text', text: '**Why the two monsoons matter**\n- The coasts of **Kerala (Malabar)** and **Tamil Nadu (Coromandel)** get rain from **both**.\n- So farmers in the south can also grow crops in the time between the two monsoons. This time is dry in the north.\n- Farmers in the north then use **groundwater, rivers, canals, ponds** and the water left in the soil.\n- Tamil Nadu, West Bengal and Andhra Pradesh can grow **rice all year**: they have monsoon rain and irrigation.' },
    { type: 'figure', svg: table(['Season', 'Weather', 'Crops'], [['Kharif', '**Monsoon**: hot, heavy rain', 'Rice, maize, jowar, bajra, sugarcane, groundnut, cotton'], ['Rabi', '**Winter**: cool, less water', 'Wheat, barley, peas, mustard, gram'], ['Zaid', '**Summer**: hot and dry', 'Watermelon, cucumber, muskmelon, pumpkin']]), caption: 'The 3 crop seasons: the most important table in this chapter' },
    { type: 'figure', svg: months([['Kharif', [6, 7, 8, 9, 10], '#16a34a'], ['Rabi', [10, 11, 12, 1, 2, 3, 4], '#d97706'], ['Zaid', [3, 4, 5, 6], '#dc2626']]), caption: 'Roughly when each season falls (it changes a little from place to place)' },
    { type: 'text', text: '**Old and new names**\n- Kharif, rabi and zaid are **Arabic** words, used since **Mughal times**.\n- Older names: **kedara** (wet crops), **haimana** (winter crops), **graishmika** (summer crops).\n\n**A problem:** kharif crops need the monsoon to come **on time**. If it is late, or there is too much rain, the crop can be lost.' },
    { type: 'tip', text: '**K**harif = **K**eeps wet (rain). **R**abi = **R**azai weather (winter). **Z**aid = **Z**ero school (summer holidays, and watermelons!).' },
    { type: 'mistake', text: 'Wheat is a **rabi** crop, not kharif. Rice is **kharif**, not rabi. These two are mixed up most often.' },
    { type: 'example', title: 'Exam practice: rice in Kerala, wheat in Punjab', problem: 'Why do farmers in Kerala grow rice while farmers in Punjab grow mostly wheat? What would happen if they swapped?', steps: ['**Kerala** is hot and gets heavy rain from both monsoons. Rice needs heat and a lot of water → good for rice.', '**Punjab** has rich soil and a cool, dry winter. Wheat needs cool weather and less water → good for wheat.', '**If they swapped:** wheat in Kerala would suffer from too much heat and rain. Rice in Punjab would need huge amounts of groundwater.', '**So** both would get smaller harvests or spend much more money.'] },
  ],
  // ---------------------------------------------------------------- 1.3
  'ss7-c1-3': [
    { type: 'text', text: '**What is soil?**\n- Soil is the thin **top layer** of the Earth\'s crust where plants grow.\n- It gives plants **nutrients, water and support**.\n- It is full of life: **bacteria, fungi, earthworms and insects**.\n- It contains 4 things: **minerals, organic matter (humus), water and air**.\n\n**Humus** is the dark part made from dead plants and animals. It is rich in nutrients and **holds water**.' },
    { type: 'text', text: '**How is soil made?**\n- **1.** The solid rock at the bottom (**bedrock**) starts to break up. This breaking is called **weathering**.\n- **2.** Dead plants and animals mix in and help it to break up more.\n- **3.** Layers form.\n- **4.** Thick plants can now grow on the finished soil.\n\nIt takes from **a hundred years to many thousands of years**. So we must look after it!' },
    { type: 'figure', svg: stack([['Humus', 'dark, from dead plants and animals', '#3f2a14'], ['Topsoil', 'where most roots grow', '#7a4b22'], ['Broken rock', 'rock that is still breaking up', '#a9743f'], ['Parent material', 'the material the soil is made from', '#b99a72'], ['Bedrock', 'solid rock at the bottom', '#8b8b8b']]), caption: 'Layers of soil, from top to bottom' },
    { type: 'figure', svg: table(['Soil', 'How it is made, what it is like', 'Crops'], [['Alluvial', '**Silt brought by rivers**. Rich in nutrients', 'Rice, wheat, sugarcane, jute'], ['Black (cotton)', 'From **volcanic rock**. Holds a lot of water, very fertile', 'Cotton, jowar, wheat, sugarcane'], ['Red', 'From old rock or cooled lava. **Iron** makes it red. Not very fertile', 'Ragi, groundnut, red gram, rice'], ['Laterite', 'Rock weathered by **rain**. Mostly iron and aluminium left. Goes **hard** in the heat. Not fertile', 'Tea, coffee, rubber, cashew, coconut'], ['Desert (sandy)', 'Small grains of **sand**', 'Bajra, groundnut'], ['Mountain (alpine)', 'Made by **ice** freezing and melting. Thin, rough and rocky', 'Tea, cardamom, nutmeg, fruit']]), caption: 'The 6 main soils of India' },
    { type: 'text', text: '**Looking after the soil: old ways**\n- **Crop rotation**: a different crop in the same field each season, so that the soil does not lose the same nutrients again and again.\n- **Multiple cropping**: many crops in the same field. Fewer pests, and at least one crop will survive.\n- **Contour ploughing**: ploughing **along the curves** of a hill, so rain does not wash the soil away.\n- **Natural fertiliser**: cow dung, or **panchagavya** (5 cow products: dung, urine, milk, curd and ghee).\n\n**Newer ways**\n- **Terracing**: flat steps on hills slow down the water.\n- **Afforestation**: planting trees, because roots hold the soil.\n- Using fertiliser in **exact** amounts.\n\n**Mulching** (covering the soil) and ploughing back leftover stalks are old ways that are still used.' },
    { type: 'tip', text: '6 soils: "**A** **B**ig **R**ed **L**orry **D**rives to the **M**ountains" → **A**lluvial, **B**lack, **R**ed, **L**aterite, **D**esert, **M**ountain.\n\n**L**aterite = **L**eached: rain has washed the goodness out. **Panch** = 5.' },
    { type: 'mistake', text: 'Red soil and laterite soil are both reddish because of **iron**. The difference: laterite is made by heavy **rain** and goes **hard like brick** when it is hot.' },
  ],
  // ---------------------------------------------------------------- 1.4
  'ss7-c1-4': [
    { type: 'figure', svg: table(['', 'Rain-fed farming', 'Irrigated farming'], [['Water from', '**Only rain**', '**Canals, wells, tanks, pipes**'], ['Where', 'There is enough monsoon rain', 'Rain is low or not regular'], ['Problem', 'Droughts and late monsoons', 'Can use up groundwater'], ['What farmers do', 'Grow crops that need little water; store rainwater', 'Use drip and sprinklers to save water']]), caption: 'Two ways of getting water' },
    { type: 'text', text: '**Old irrigation systems**\n- **Phad** (Maharashtra): the village **shares** small canals that bring river water to the fields.\n- **Bamboo drip irrigation** (northeast India): **bamboo pipes** carry spring water to the fields.\n- **Kallanai** or Grand Anicut: built by **Karikala** across the **Kaveri** in the south, about **1,800 years ago**. It waters thousands of hectares.\n- **Munsar Lake** (Viramgam, Gujarat): a lake made by people, built by Queen **Minaldevi** of the Chaulukyas, 11th century.\n- There are many Indian names for water structures: kund, ahar, pokhar, khadin, eri, kull, surangam…' },
    { type: 'text', text: '**Modern irrigation**\n- **Drip** (or trickle): pipes with tiny holes give water slowly, **straight to the roots**. Very little is wasted.\n- **Sprinkler**: sprays water into the air. It falls like **artificial rain**.\n- **Why we need them:** groundwater is falling fast in many parts of India.\n- **What irrigation gives us:** farming in dry places, bigger harvests, a steady supply of food.' },
    { type: 'text', text: '**Seeds: then**\n- Families **saved** the best seeds, **shared** them and passed them down.\n- The **Arthashastra** tells farmers how to treat seeds. Example: rub cotton seeds with cow dung.\n- The Indian **seed drill** did **3 jobs in one go**: prepared the soil, planted the seed and closed the furrow.\n\n**Seeds: now**\n- **Beejamrit**: a paste with cow dung and urine to coat seeds. **ICAR** has developed ways to use it. It protects the seed and helps it to sprout faster.\n- More and more farmers **buy seeds from companies**.' },
    { type: 'figure', svg: table(['Company seeds', ''], [['Good', 'Bigger harvest; pests do less harm'], ['Not so good', 'Seeds from the new plants often cannot be sown next year, so farmers must **buy again**. They **depend** on the company']]), caption: 'Two sides of company seeds' },
    { type: 'tip', text: '**D**rip goes **D**own to the roots. **S**prinkler **S**prays the **S**ky.\n\n**ICAR** = Indian Council of Agricultural Research: the scientists who help farmers.' },
    { type: 'mistake', text: 'Bamboo drip irrigation is a **traditional** method. Drip irrigation with tubes and emitters is a **modern** one. The idea is the same!' },
  ],
  // ---------------------------------------------------------------- 1.5
  'ss7-c1-5': [
    { type: 'text', text: '**Traditional farming**\n- Plant + soil + tiny living things = **one system** that helps each other.\n- Small farms, family work, animals, farmyard manure.\n- Follows the cycle of seasons (**ritu chakra**).\n\n**Examples**\n- **Terrace farming**: flat steps on hillsides. Saves soil and water.\n- **Kulagar** (Goa): a home garden with food crops, fruit, spices and medicine plants. Konkani: **kula** = family, **agar** = storehouse.\n- **Gokrishi**: cow-based farming. Cows give manure, bullocks plough.\n\nICAR wrote down almost **5,000** old practices and tested over a hundred. **More than 85%** of these were proved right by science.' },
    { type: 'text', text: '**The Green Revolution (1960s and 1970s)**\n4 new things. Remember **S-W-F-M**:\n- **S**eeds: high-yielding varieties (**HYV**)\n- **W**ater: more irrigation\n- **F**ertilisers and pesticides made from chemicals\n- **M**achines: tractors and harvesters\n\n**Who?** **M. S. Swaminathan**, "architect of the Green Revolution". He received the **Bharat Ratna**.\n\n**Result:** much more **wheat and rice**. India could grow enough food for itself (**self-sufficient**).' },
    { type: 'figure', svg: table(['', 'Traditional', 'Modern'], [['Harvest', 'Often smaller', '**Much bigger**, quickly'], ['Fertiliser', 'Manure, compost', 'Chemicals'], ['Soil', 'Stays healthy', 'Becomes poor over time'], ['Water', 'Usually uses less', 'Groundwater goes down'], ['Nature', 'Works with it', 'Pollution; harms bees and health']]), caption: 'Both have good points. The aim today is a balance.' },
    { type: 'text', text: '**Sustainable farming = new methods + old wisdom**\nIt gives us food today without harming the land for tomorrow.\n- **Organic farming**: no chemicals. Uses compost, manure and **seed cake** (what is left after oil is pressed from seeds).\n- **Neem** pesticide: natural and much less harmful.\n- **Sikkim**: the world\'s first **100% organic state**. It banned chemical fertilisers and pesticides in **2014**.\n- **Hydroponics**: growing plants in **water with nutrients, without soil**. Good for cities and places with poor soil.\n- **3 farming systems of India honoured by the FAO**: **saffron** in Kashmir, farming with **forests** in Odisha, farming **below sea level** in Kerala.' },
    { type: 'figure', svg: table(['Farmers\' problem', 'What the government does'], [['Small farms: average only about **¾ hectare**, like a football field', 'Training and research on new methods'], ['Machines, seeds and power **cost a lot**', 'Help with seeds and fertiliser; cheaper electricity'], ['**Climate change**: droughts, rain at the wrong time', 'Weather news; crop insurance (**PM Fasal Bima Yojana**)'], ['Hard to get a **fair price**', 'Buys important crops; cold storage; digital markets'], ['**Loans** they cannot pay back (debt trap)', 'Schemes that give financial help']]), caption: 'Problems and help' },
    { type: 'text', text: '**Why is the Ganga in trouble?**\n- Himalayan **glaciers** are melting because of global warming\n- Too much water is taken for **irrigation**\n- Too much **groundwater** is pumped out\n- Hundreds of **dams** stop the natural flow\n\nMore than **500 million** people depend on its basin, so this is serious.' },
    { type: 'tip', text: '1 hectare = **10,000 square metres** = a square of 100 m × 100 m.' },
    { type: 'mistake', text: 'The Green Revolution was not "all good" or "all bad". For full marks, give **both**: more food and self-sufficiency, **but** harm to soil, water and health.' },
    { type: 'example', title: 'Exam practice: sustainable farming', problem: 'Why is sustainable agriculture important? Write a short note.', steps: ['**Meaning:** farming that gives enough food now and keeps soil and water healthy for the future.', '**Why needed:** chemicals made the soil poor, polluted water and harmed health; groundwater is falling.', '**How:** compost, neem pesticide, crop rotation, drip irrigation, organic farming.', '**Example:** Sikkim became the first 100% organic state.', '**End:** it joins old wisdom with new methods, so farmers can earn and nature is safe.'] },
  ],
};

// ============================== DATA USED BY THE RECIPES ==============================

const TERMS: Pair[] = [
  ['Pisciculture', 'rearing fish'], ['Apiculture', 'keeping bees'], ['Horticulture', 'growing fruit, vegetables and flowers'], ['Animal husbandry', 'raising livestock'],
  ['Forestry', 'growing and looking after trees'], ['Intercropping', 'growing two or more crops together'], ['Threshing', 'separating grain from the stalk'], ['Grafting', 'joining two plants to grow as one'],
];
const TEXTS: Pair[] = [
  ['Kautilya', 'Arthashastra'], ['Varahamihira', 'Brihatsamhita'], ['Surapala', 'Vrikshayurveda'], ['Early Tamil poets', 'Sangam literature'],
];
const PLACES1: Pair[] = [
  ['Mehrgarh', 'barley and millets, 7th millennium BCE'], ['the Ganga Plain', 'very early rice grains'], ['Kalibangan', 'intercropping, about 2800 BCE'], ['Punjab', 'golden wheat fields'], ['the Nilgiris', 'tea gardens'], ['the Kashmir valley', 'saffron'],
];
const CROP_SEASON: Pair[] = [
  ...['Rice', 'Maize', 'Jowar', 'Bajra', 'Sugarcane', 'Groundnut', 'Cotton'].map((c): Pair => [c, 'Kharif (monsoon)']),
  ...['Wheat', 'Barley', 'Peas', 'Mustard', 'Gram'].map((c): Pair => [c, 'Rabi (winter)']),
  ...['Watermelon', 'Cucumber', 'Muskmelon', 'Pumpkin'].map((c): Pair => [c, 'Zaid (summer)']),
];
const CLIMATES: Pair[] = [
  ['Alpine', 'the Himalayas'], ['Temperate', 'the lower Himalayas'], ['Subtropical', 'the northern plains'], ['Arid', 'the Thar Desert'], ['Tropical wet', 'the western coastal strip'], ['Semi-arid', 'the central Deccan Plateau'], ['Tropical', 'eastern India and the southern peninsula'],
];
const SOILS: Pair[] = [
  ['Alluvial soil', 'silt brought by rivers, rich in nutrients'], ['Black soil', 'from volcanic rock, holds a lot of moisture'], ['Red soil', 'formed from old rock or cooled lava, with iron in it'], ['Laterite soil', 'formed by rain weathering rock, hardens in the heat'], ['Desert soil', 'made up mostly of grains of sand'], ['Mountain soil', 'formed by freezing and melting ice; thin and rocky'],
];
const SOIL_CARE: Pair[] = [
  ['Crop rotation', 'a different crop in the same field each season'], ['Multiple cropping', 'many crops grown in the same field'], ['Contour ploughing', 'ploughing along the curves of a hill slope'], ['Terracing', 'cutting flat steps into a hillside'], ['Afforestation', 'planting trees'], ['Using panchagavya', 'feeding the soil with five cow products'],
];
const WATER: Pair[] = [
  ['The phad system', 'shared village canals in Maharashtra'], ['Bamboo drip irrigation', 'bamboo pipes in northeast India'], ['Kallanai', 'built by Karikala across the Kaveri'], ['Munsar Lake', 'built by Queen Minaldevi in Gujarat'], ['Modern drip irrigation', 'tubes that bring water slowly to the roots'], ['Sprinkler irrigation', 'water sprayed like artificial rain'],
];
const WAYS: Pair[] = [
  ['Terrace farming', 'flat steps on hillsides'], ['Kulagar', 'a home garden of many crops in Goa'], ['Gokrishi', 'farming based on cows and bullocks'], ['Organic farming', 'no chemical fertilisers or pesticides'], ['Hydroponics', 'growing plants in water with nutrients'], ['Green Revolution', 'HYV seeds, chemicals, irrigation and machines'],
];
const HERITAGE: Pair[] = [
  ['Kashmir', 'saffron farming'], ['Odisha', 'farming together with forests'], ['Kerala', 'farming below sea level'], ['Sikkim', '100% organic farming'], ['Goa', 'kulagar home gardens'], ['Maharashtra', 'phad canals'],
];

const T = (n: number) => `ss7-c1-${n}`;

export const generators: Generator[] = [
  // 1.1
  matchGen('ss1-terms', T(1), 1, 'farming words', 'Match each farming word with its meaning.', TERMS, 'Word', 'Meaning'),
  pairGen('ss1-termq', T(1), 1, 'farming words', (x) => `What does "${x.toLowerCase()}" mean?`, TERMS),
  pairGen('ss1-places', T(1), 2, 'places and farming', (x) => `What ${x === 'the Nilgiris' ? 'are' : 'is'} ${x} known for in the story of farming?`, PLACES1),
  matchGen('ss1-texts', T(1), 2, 'old texts and their writers', 'Match each writer with the text.', TEXTS, 'Writer', 'Text'),
  tfGen('ss1-tf1', T(1), 1, 'farming then and now', [
    ['Agriculture means only growing crops.', false, 'It also covers animal husbandry, forestry and horticulture.'],
    ['The Harappans mainly ate barley and wheat.', true, 'Barley and wheat were their staple crops.'],
    ['More than 75% of the people who work in farming in rural India are women.', true, 'This is the 2025 figure in the book.'],
    ['Agriculture gives about 18% of India\'s GDP.', true, 'A little over 18% (2022–23).'],
    ['Only 10% of India\'s workers are in agriculture.', false, 'It is about 46% of workers.'],
    ['Intercropping was first invented in the 1960s.', false, 'It was already done at Kalibangan about 2800 BCE.'],
    ['Mehrgarh is an early farming site in Baluchistan.', true, 'Barley and millets were grown there in the 7th millennium BCE.'],
    ['Grafting is described in the Brihatsamhita.', true, 'Varahamihira described it, and it is still used today.'],
  ]),
  fibGen('ss1-fib1', T(1), 2, 'farming then and now', [
    ['In Latin, "agri" means ____.', ['field', 'fields'], 'agri = field, culture = to cultivate.'],
    ['Rearing fish is called ____.', ['pisciculture', 'fish farming'], 'Pisci = fish.'],
    ['Beekeeping is also called ____.', ['apiculture'], 'Api = bees.'],
    ['Growing two or more crops together in a field is called ____.', ['intercropping', 'inter cropping', 'mixed cropping'], 'An example is sugarcane with pumpkin.'],
    ['Joining two plants so that they grow as one is called ____.', ['grafting'], 'It joins the good qualities of both plants.'],
    ['Intercropping was done about 2800 BCE at ____ in Rajasthan.', ['Kalibangan'], 'Crossing furrows found there show it.'],
    ['The Arthashastra was written by ____.', ['Kautilya', 'Chanakya'], 'Kautilya is also called Chanakya.'],
    ['Separating the grain from the stalk is called ____.', ['threshing'], 'It is done by hand or by a machine.'],
  ]),
  // 1.2
  pairGen('ss1-season', T(2), 1, 'crops and seasons', (x) => `In which season ${x === 'Peas' ? 'are peas' : `is ${x.toLowerCase()}`} mainly grown?`, CROP_SEASON, 'Does it like heavy rain, a cool winter, or a hot summer?'),
  oddGen('ss1-seasonodd', T(2), 2, 'crop seasons', [
    ['a kharif crop', ['Rice', 'Maize', 'Jowar', 'Bajra', 'Sugarcane', 'Groundnut', 'Cotton'], ['Wheat', 'Barley', 'Mustard', 'Gram', 'Peas']],
    ['a rabi crop', ['Wheat', 'Barley', 'Peas', 'Mustard', 'Gram'], ['Rice', 'Maize', 'Cotton', 'Bajra', 'Watermelon']],
    ['a zaid crop', ['Watermelon', 'Cucumber', 'Muskmelon', 'Pumpkin'], ['Wheat', 'Rice', 'Mustard', 'Cotton']],
  ]),
  matchGen('ss1-climate', T(2), 2, 'the climates of India', 'Match each climate with the place.', CLIMATES, 'Climate', 'Place'),
  pairGen('ss1-climateq', T(2), 2, 'the climates of India', (x) => `Which part of India has the "${x}" type of climate?`, CLIMATES),
  tfGen('ss1-tf2', T(2), 1, 'climate and crop seasons', [
    ['Wheat is a rabi crop.', true, 'It is sown as winter begins and harvested in spring.'],
    ['Rice is mainly a rabi crop.', false, 'Rice is mainly a kharif crop. It needs a lot of water.'],
    ['The southwest monsoon brings rain from June to September.', true, 'It helps the kharif crops.'],
    ['The northeast monsoon brings rain mainly to Punjab and Rajasthan.', false, 'It brings rain to the east and south of India.'],
    ['Zaid crops grow in summer.', true, 'E.g. watermelon, cucumber and pumpkin.'],
    ['The Kerala coast gets rain from both monsoons.', true, 'So does the coast of Tamil Nadu.'],
    ['Kharif, rabi and zaid are Sanskrit words.', false, 'They are Arabic words, used since Mughal times.'],
    ['India is divided into 15 agroclimatic zones.', true, 'This helps the government to plan farming.'],
  ]),
  fibGen('ss1-fib2', T(2), 2, 'climate and crop seasons', [
    ['Crops grown in the monsoon are called ____ crops.', ['kharif'], 'E.g. rice, maize, cotton.'],
    ['Crops grown in winter are called ____ crops.', ['rabi'], 'E.g. wheat, mustard, gram.'],
    ['Summer crops like watermelon are called ____ crops.', ['zaid'], 'E.g. cucumber, muskmelon, pumpkin.'],
    ['Kharif, rabi and zaid are words from the ____ language.', ['Arabic'], 'They have been used since Mughal times.'],
    ['The rain from October to December is brought by the ____ monsoon.', ['northeast', 'north east', 'northeastern'], 'It helps the east and south of India.'],
    ['The climate of the Thar Desert is ____.', ['arid', 'dry'], 'Arid means very dry.'],
    ['The old name for winter crops was ____.', ['haimana'], 'Kedara = wet, haimana = winter, graishmika = summer.'],
  ]),
  // 1.3
  matchGen('ss1-soils', T(3), 1, 'the soils of India', 'Match each soil with its description.', SOILS, 'Soil', 'Description'),
  pairGen('ss1-soilq', T(3), 2, 'the soils of India', (x) => `Which of these describes ${x.toLowerCase()}?`, SOILS),
  matchGen('ss1-care', T(3), 2, 'looking after the soil', 'Match each method with what the farmer does.', SOIL_CARE, 'Method', 'What it means'),
  mcGen('ss1-mc3', T(3), 2, 'soil', [
    ['Which soil is best known for growing cotton?', 'Black soil', ['Laterite soil', 'Mountain soil', 'Desert soil'], 'Black soil holds water well. It is also called cotton soil.'],
    ['Which soil is laid down by rivers?', 'Alluvial soil', ['Black soil', 'Red soil', 'Laterite soil'], 'Rivers carry silt from the mountains and leave it on the plains.'],
    ['Tea, coffee, rubber and cashew grow in which soil?', 'Laterite soil', ['Alluvial soil', 'Desert soil', 'Black soil'], 'These crops are grown in the rainy laterite areas.'],
    ['What makes red soil red?', 'Iron', ['Humus', 'Salt', 'Silt'], 'Iron reacts with air and water and turns reddish.'],
    ['Which is the lowest layer of soil?', 'Bedrock', ['Humus', 'Topsoil', 'Broken rock'], 'Bedrock is the solid rock at the bottom.'],
    ['What is the breaking down of rock into small pieces called?', 'Weathering', ['Irrigation', 'Threshing', 'Mulching'], 'It can be caused by physical or chemical changes, or by living things.'],
    ['Why do farmers rotate crops?', 'So the soil does not keep losing the same nutrients', ['So the crops all ripen on the same day', 'So they can use more chemical fertiliser', 'To stop the rain'], 'Each crop takes different nutrients from the soil.'],
    ['Which soil is formed by freezing and melting ice?', 'Mountain soil', ['Black soil', 'Alluvial soil', 'Red soil'], 'Ice breaks the rock. The soil is thin and rocky.'],
  ]),
  tfGen('ss1-tf3', T(3), 1, 'soil', [
    ['Humus holds water and is rich in nutrients.', true, 'It comes from dead plants and animals.'],
    ['New soil forms in a few weeks.', false, 'It takes from a century to thousands of years.'],
    ['Laterite soil is the most fertile soil of India.', false, 'Rain has washed most minerals out of it, so it is not fertile.'],
    ['Black soil is formed from volcanic rock.', true, 'It holds a lot of moisture and is very fertile.'],
    ['Earthworms and bacteria are harmful to soil.', false, 'They break down dead matter and keep soil healthy.'],
    ['Tree roots help to hold the soil in place.', true, 'That is why afforestation helps to prevent erosion.'],
    ['Contour ploughing means ploughing straight up and down a hill.', false, 'It means ploughing along the curves of the slope.'],
    ['Alluvial soil is brought by rivers.', true, 'It is silt from mountains and plateaus.'],
  ]),
  fibGen('ss1-fib3', T(3), 2, 'soil', [
    ['The dark part of soil made from dead plants and animals is called ____.', ['humus'], 'Humus is the Latin word for earth.'],
    ['Black soil is also called ____ soil.', ['cotton'], 'Cotton grows very well in it.'],
    ['Soil brought by rivers is called ____ soil.', ['alluvial'], 'It is made of silt.'],
    ['The solid rock below the soil is called ____.', ['bedrock'], 'Soil is formed from it by weathering.'],
    ['Planting trees to protect the soil is called ____.', ['afforestation'], 'Roots hold the soil.'],
    ['A mixture of five cow products used as fertiliser is ____.', ['panchagavya'], 'Dung, urine, milk, curd and ghee.'],
    ['Red soil is red because it contains ____.', ['iron'], 'Iron turns reddish in air and water.'],
    ['Fine, dust-like soil carried by rivers is called ____.', ['silt'], 'Silt is bigger than clay and smaller than sand.'],
  ]),
  // 1.4
  matchGen('ss1-water', T(4), 1, 'irrigation', 'Match each one with its description.', WATER, 'Name', 'Description'),
  pairGen('ss1-waterq', T(4), 2, 'irrigation', (x) => `Which of these describes ${/^(Kall|Muns)/.test(x) ? x : x.toLowerCase()}?`, WATER),
  mcGen('ss1-mc4', T(4), 2, 'water and seeds', [
    ['Which method gives water straight to the roots?', 'Drip irrigation', ['Sprinkler irrigation', 'Rain-fed farming', 'Flooding the field'], 'Small tubes drip water near the roots, so little is wasted.'],
    ['What is the main problem of rain-fed farming?', 'Droughts and late monsoons', ['Too many machines', 'Too much electricity', 'Too many canals'], 'It depends only on rain.'],
    ['How many jobs did the old Indian seed drill do in one go?', '3', ['1', '2', '5'], 'It prepared the soil, planted the seed and closed the furrow.'],
    ['What is beejamrit used for?', 'Coating seeds before sowing', ['Killing weeds in the field', 'Cleaning water in a tank', 'Feeding cows'], 'It protects seeds and helps them sprout faster.'],
    ['Why do some people criticise company seeds?', 'Farmers often have to buy new seeds every year', ['They never grow', 'They always give very small harvests', 'They can be sown only by very large machines'], 'Seeds from the new plants often cannot be sown again.'],
    ['Why are drip and sprinkler irrigation needed today?', 'Groundwater is going down fast', ['Rain has stopped completely', 'Plants need less light', 'Soil does not need water'], 'They use water carefully.'],
    ['In which state is the phad system found?', 'Maharashtra', ['Punjab', 'Kerala', 'Assam'], 'Villages share small canals from the river.'],
    ['The Kallanai was built across which river?', 'Kaveri', ['Ganga', 'Narmada', 'Godavari'], 'Karikala built it about 1,800 years ago.'],
  ]),
  tfGen('ss1-tf4', T(4), 1, 'water and seeds', [
    ['Rain-fed farming depends only on rain.', true, 'So droughts and late monsoons are a big problem.'],
    ['Sprinklers give water straight to the roots through tubes.', false, 'Sprinklers spray water in the air. Drip goes to the roots.'],
    ['The Kallanai waters thousands of hectares of land.', true, 'It was built about 1,800 years ago across the Kaveri.'],
    ['Bamboo drip irrigation is a tradition of Rajasthan.', false, 'It is used in northeast India.'],
    ['Munsar Lake is a natural lake.', false, 'It was built in the 11th century by Queen Minaldevi.'],
    ['Irrigation lets farmers grow crops in places with little rain.', true, 'It also makes harvests bigger.'],
    ['In the past, families saved and shared seeds.', true, 'They kept the best seeds for the next season.'],
    ['Seeds from plants grown with company seeds can always be sown again.', false, 'Often they are not suitable, so farmers buy again.'],
  ]),
  fibGen('ss1-fib4', T(4), 2, 'water and seeds', [
    ['Farming that depends only on rain is called ____ farming.', ['rain-fed', 'rainfed'], 'Irrigated farming uses canals, wells or pipes.'],
    ['____ irrigation sends water slowly to the roots through tubes.', ['drip', 'trickle'], 'It is also called trickle irrigation.'],
    ['____ irrigation sprays water like artificial rain.', ['sprinkler'], 'It can be used in wheat fields, for example.'],
    ['The Kallanai was built by ____.', ['Karikala', 'Karikala Chola'], 'He was an early Chola king.'],
    ['In northeast India, spring water is carried to fields in pipes made of ____.', ['bamboo'], 'This is traditional drip irrigation.'],
    ['The paste used to coat seeds is called ____.', ['beejamrit', 'bijamrit', 'beejamrut', 'beejamrita'], 'It is made with cow dung and urine.'],
    ['The shared canal system of Maharashtra is called the ____ system.', ['phad'], 'The village shares the river water.'],
  ]),
  // 1.5
  matchGen('ss1-ways', T(5), 1, 'ways of farming', 'Match each way of farming with its meaning.', WAYS, 'Way of farming', 'Meaning'),
  pairGen('ss1-where', T(5), 2, 'places and their farming', (x) => `Which kind of farming is ${x} known for?`, HERITAGE),
  oddGen('ss1-gr', T(5), 2, 'old and new farming', [
    ['a part of the Green Revolution', ['High-yielding seeds', 'Chemical fertilisers', 'More irrigation', 'Tractors and harvesters', 'Chemical pesticides'], ['Neem pesticide', 'Panchagavya', 'Kulagar gardens']],
    ['a harmful effect of too many chemicals', ['Poor soil', 'Polluted water', 'Harm to bees', 'Health problems'], ['More earthworms', 'Cleaner rivers']],
    ['used in organic farming', ['Compost', 'Seed cake', 'Animal manure', 'Neem pesticide'], ['Chemical fertiliser', 'Chemical pesticide']],
    ['a way the government helps farmers', ['Crop insurance', 'Weather information', 'Buying important crops', 'Cheaper electricity for irrigation'], ['Making farms smaller', 'Banning cold storage']],
    ['a problem that farmers face', ['Small farms', 'Climate change', 'Costly machines', 'Loans they cannot repay'], ['Crop insurance', 'Cold storage']],
  ]),
  tfGen('ss1-tf5', T(5), 1, 'old and new ways of farming', [
    ['The Green Revolution made India self-sufficient in food.', true, 'Harvests of wheat and rice grew a lot.'],
    ['The Green Revolution had no bad effects.', false, 'It harmed soil, groundwater and health over time.'],
    ['Sikkim is the world\'s first 100% organic state.', true, 'It banned chemical fertilisers and pesticides in 2014.'],
    ['Plants can never grow without soil.', false, 'In hydroponics they grow in water with nutrients.'],
    ['Terrace farming is done on flat plains.', false, 'It is done on hill slopes.'],
    ['Science has proved many traditional farming practices right.', true, 'More than 85% of the tested ones were validated.'],
    ['The average farm in India is about 50 hectares.', false, 'It is only about three-fourths of a hectare.'],
    ['M. S. Swaminathan is called the architect of the Green Revolution.', true, 'He received the Bharat Ratna.'],
  ]),
  fibGen('ss1-fib5', T(5), 2, 'old and new ways of farming', [
    ['The big change in farming in the 1960s and 1970s is called the ____ Revolution.', ['Green'], 'It brought HYV seeds, chemicals, irrigation and machines.'],
    ['HYV stands for High-____ Varieties.', ['Yielding', 'yield'], 'High-yielding means they give a big harvest.'],
    ['The first 100% organic state is ____.', ['Sikkim'], 'It banned farm chemicals in 2014.'],
    ['Growing plants in water without soil is called ____.', ['hydroponics'], 'Hydro = water.'],
    ['Farming without chemical fertilisers and pesticides is called ____ farming.', ['organic'], 'It uses compost and manure.'],
    ['The traditional home garden of Goa is called ____.', ['kulagar'], 'kula = family, agar = storehouse.'],
    ['A natural pesticide is made from the ____ tree.', ['neem'], 'It harms nature much less than chemicals.'],
    ['1 hectare = 100 m × ____ m.', ['100'], '100 m × 100 m = 10,000 square metres.'],
  ]),
  firstGen('ss1-first', T(5), 3, 'the story of farming', [
    [-7000, '7th millennium BCE', 'Barley and millets grown at Mehrgarh'], [-3500, 'about 3500 BCE', 'Cattle and other animals domesticated'], [-2800, 'about 2800 BCE', 'Intercropping at Kalibangan'], [200, 'about 1,800 years ago', 'The Kallanai built across the Kaveri'], [1050, '11th century CE', 'Munsar Lake built at Viramgam'], [1965, '1960s–70s', 'The Green Revolution'], [2014, '2014', 'Sikkim bans farm chemicals'],
  ]),
];

// ============================== QUESTION BANK ==============================

export const questions: Question[] = [
  ...bank(T(1), [
    mc(1, 'Which of these is NOT a part of agriculture?', 'Mining coal', ['Forestry', 'Horticulture', 'Animal husbandry'], 'Think of F-A-F-H.', 'Agriculture = farming, animal husbandry, forestry and horticulture.'),
    mc(2, 'A farmer grows sugarcane and pumpkin in the same field at the same time. What is this called?', 'Intercropping', ['Crop rotation', 'Grafting', 'Pisciculture'], 'The two crops grow at the SAME time.', 'Two or more crops together at the same time = intercropping.'),
    mc(2, 'How do we know that farmers at Kalibangan grew two crops together?', 'From crossing furrows found in the soil', ['From a picture painted in a cave', 'From coins that show two plants', 'From a stone pillar'], 'Archaeologists dug up an old field.', 'Two sets of furrows crossing each other were found, from about 2800 BCE.'),
    mc(3, 'About 46% of workers are in agriculture, but it gives only about 18% of GDP. What does this suggest?', 'Many farm workers earn less than other workers', ['Farming is not needed in India any more', 'Farm workers earn more than other workers', 'Nobody works in cities'], 'Many people share a small part of the money.', 'A large share of the people share a small share of the income, so each person often earns less.'),
    mt(2, 'Match the word with its meaning.', [['Agri', 'field'], ['Culture', 'to cultivate'], ['Yava', 'barley'], ['Vrihi', 'rice'], ['Godhuma', 'wheat']], 'The first two are Latin. The last three are from the Vedas.', 'Word', 'Meaning'),
    fib(1, 'Raising livestock such as cows and goats is called animal ____.', ['husbandry'], 'One of the 4 parts: F-A-F-H.', 'Animal husbandry = raising livestock.'),
    fib(2, 'The staple crops of the Harappans were barley and ____.', ['wheat'], 'It is used to make chapatis.', 'Barley and wheat were their main food crops.'),
    wr(1, 2, 'What does the term "agriculture" include?', 'Agriculture includes growing crops, animal husbandry (raising livestock), forestry and horticulture (growing fruit, vegetables and flowers).\n\nFish rearing, beekeeping and silkworm rearing are allied (connected) activities.', 'Remember F-A-F-H.'),
    wr(2, 3, 'How do we know that farming in India is very old? Give three points.', 'Any three:\n- Rice grains from the 8th–7th millennium BCE were found in the Ganga Plain.\n- Barley and millets were grown at Mehrgarh in the 7th millennium BCE.\n- Kalibangan shows intercropping about 2800 BCE.\n- Old texts such as the Arthashastra, Brihatsamhita and Vrikshayurveda write about farming.', 'Think of places that were dug up, and of old texts.'),
    wr(3, 5, '"Agriculture is very important for India." Explain with five points.', '- **Food:** it gives us grains, pulses, vegetables, fruit, oil, milk and eggs.\n- **Jobs:** about 46% of India\'s workers depend on it.\n- **Money:** it gives a little over 18% of the country\'s GDP.\n- **Raw materials:** cotton, jute and silk go to factories to make cloth.\n- **Women\'s work:** over 75% of rural farm workers are women.\n- **Culture:** farming is very old here, and many old texts speak of it.', 'Food, jobs, money, raw materials, culture.'),
  ]),
  ...bank(T(2), [
    mt(1, 'Match the season with the time of the year.', [['Kharif', 'monsoon'], ['Rabi', 'winter'], ['Zaid', 'summer']], 'R for Razai weather.', 'Crop season', 'Time'),
    mt(2, 'Match the old name with its meaning.', [['Kedara', 'wet crops'], ['Haimana', 'winter crops'], ['Graishmika', 'summer crops']], 'Grishma ritu is the hot season. Hima means snow.', 'Old name', 'Meaning'),
    mc(1, 'Which crop would a farmer in north India sow in November?', 'Wheat', ['Rice', 'Watermelon', 'Cotton'], 'November is the start of winter.', 'Wheat is a rabi crop: sown at the start of winter.'),
    mc(2, 'Why can Tamil Nadu and West Bengal grow rice all year?', 'They get enough water from monsoon rain and irrigation', ['They have dry, sandy soil that rice likes best', 'It snows there', 'Rice needs less water than wheat and gram'], 'What does rice need most?', 'Rice needs a lot of water, and these states have it.'),
    mc(2, 'The monsoon comes three weeks late. Which crops suffer most?', 'Kharif crops', ['Rabi crops', 'Zaid crops', 'No crops'], 'Which crops are sown when the rain begins?', 'Kharif crops depend on the monsoon coming on time.'),
    mc(3, 'What is used to make the agroclimatic zones of India?', 'Climate, soil, terrain and plants together', ['Only the rainfall of each district', 'The languages and festivals of people', 'Only the size of a state'], 'Agro + climatic.', 'Climate, types of soil and terrain, and vegetation are all put together.'),
    fib(1, 'The four things that decide which crops grow are soil, climate, water and ____.', ['terrain', 'land', 'relief', 'landform'], 'Flat plain, hill or slope?', 'Remember S-C-W-T: soil, climate, water, terrain.'),
    wr(1, 2, 'What is the difference between kharif and rabi crops? Give two examples of each.', '**Kharif** crops grow in the monsoon, when it is hot and wet. Examples: rice, maize (also cotton, bajra).\n\n**Rabi** crops grow in winter, when it is cool, and need less water. Examples: wheat, mustard (also barley, gram, peas).', 'Season, water, examples.'),
    wr(2, 3, 'Why do certain crops grow well only in certain places?', 'Each crop needs its own conditions:\n- **Climate:** rice likes hot, wet weather; wheat likes cool, dry weather.\n- **Soil:** cotton grows well in black soil, which holds water.\n- **Water and terrain:** tea grows on rainy hill slopes; bajra grows in dry places.\n\nSo a crop grows best where the soil, climate, water and land suit it.', 'Use S-C-W-T and give an example for each.'),
    wr(3, 5, 'Why do farmers in Kerala grow rice while farmers in Punjab grow mostly wheat? What would happen if they swapped?', '**Kerala**\n- Hot, with heavy rain from both monsoons\n- Rice needs heat and a lot of water, so it grows well\n\n**Punjab**\n- Rich alluvial soil and a cool, dry winter\n- Wheat needs cool weather and less water, so it grows well\n\n**If they swapped**\n- Wheat in Kerala would suffer from heat and too much rain\n- Rice in Punjab would need a lot of irrigation, and groundwater would fall\n- Harvests would be smaller or costs would be higher', 'Compare climate, water and soil. Then say what would go wrong.'),
  ]),
  ...bank(T(3), [
    mt(2, 'Match the soil with a crop it is known for.', [['Black soil', 'cotton'], ['Laterite soil', 'tea, coffee and cashew'], ['Alluvial soil', 'rice, wheat and jute'], ['Desert soil', 'bajra']], 'Black soil has a second name: it is a crop.', 'Soil', 'Crops'),
    mc(1, 'How many main types of soil does India have?', '6', ['3', '12', '15'], 'A Big Red Lorry Drives to the Mountains.', 'Alluvial, black, red, laterite, desert, mountain.'),
    mc(2, 'Why is laterite soil not fertile?', 'Rain has washed most of its minerals away', ['It is under the sea', 'Rivers have covered it with fresh silt', 'It has too much humus and water in it'], 'L for Leached.', 'Rain washes the minerals out. Mostly iron and aluminium are left.'),
    mc(2, 'A farmer on a hill sees soil washing away in the rain. Which two methods help most?', 'Terracing and contour ploughing', ['Threshing and grafting', 'Zaid crops and sprinklers', 'Burning stalks and cutting trees'], 'Which methods slow the water on a slope?', 'Both slow the water, so less soil is carried away.'),
    mc(3, 'Put the soil layers in order, from TOP to BOTTOM.', 'Humus, topsoil, broken rock, bedrock', ['Bedrock, humus, topsoil, broken rock', 'Topsoil, bedrock, humus, broken rock', 'Broken rock, topsoil, bedrock, humus'], 'The solid rock is at the very bottom.', 'Humus is on top, solid bedrock at the bottom.'),
    fib(1, 'The breaking of rocks into small pieces is called ____.', ['weathering'], 'The word begins with "weather".', 'Weathering turns rock into soil particles.'),
    fib(2, 'Cutting flat steps into a hillside is called ____.', ['terracing', 'terrace farming', 'terrace'], 'It comes from a word for a flat roof.', 'Flat steps slow the water and save soil.'),
    wr(1, 2, 'What is humus? Why is it useful?', 'Humus is the dark part of soil made from dead plants and animals that have broken down.\n\nIt is useful because it is rich in nutrients and holds water in the soil.', 'What it is made of + two uses.'),
    wr(2, 3, 'Explain three ways in which farmers protect the soil.', 'Any three:\n- **Crop rotation:** growing different crops in different seasons, so the same nutrients are not used up.\n- **Contour ploughing:** ploughing along the curves of a slope, so rain does not wash soil away.\n- **Terracing:** flat steps on hills slow down water.\n- **Afforestation:** tree roots hold the soil.\n- **Organic fertiliser:** cow dung and compost put nutrients back.', 'Name the method, then say HOW it helps.'),
    wr(3, 5, 'Describe any five types of soil found in India.', 'Any five:\n- **Alluvial:** silt brought by rivers; rich in nutrients; rice, wheat.\n- **Black:** from volcanic rock; holds water; very fertile; cotton.\n- **Red:** has iron; not very fertile; ragi, groundnut.\n- **Laterite:** formed by rain weathering rock; hardens in heat; not fertile; tea, coffee, cashew.\n- **Desert:** sandy; bajra.\n- **Mountain:** formed by ice; thin and rocky; fruit, cardamom.', 'For each soil: how it is made, what it is like, one crop.'),
  ]),
  ...bank(T(4), [
    mt(2, 'Match the place with its water system.', [['Maharashtra', 'phad canals'], ['Northeast India', 'bamboo pipes'], ['Tamil Nadu', 'Kallanai'], ['Gujarat', 'Munsar Lake']], 'The Kaveri flows through Tamil Nadu.', 'Place', 'Water system'),
    mc(1, 'Which of these is a traditional irrigation system?', 'Phad', ['Sprinkler', 'Tubes with emitters', 'Hydroponics'], 'It is from Maharashtra.', 'Phad is an old system of shared canals.'),
    mc(2, 'A farmer in a dry area has very little water and grows vegetables in rows. Which method is best?', 'Drip irrigation', ['Flooding the field', 'Waiting for rain', 'Sprinkling at noon'], 'Which method wastes the least water?', 'Drip sends water only to the roots.'),
    mc(2, 'What can a farmer who depends on rain do to be safer?', 'Choose crops that survive drought and store rainwater', ['Grow only rice and sugarcane every year', 'Sow the seeds in the river', 'Use more pesticide and sow the seeds late'], 'What if the rain does not come?', 'Drought-resistant crops and rainwater harvesting reduce the risk.'),
    mc(3, 'What is the same about bamboo drip irrigation and modern drip irrigation?', 'Both bring water through pipes to the plants', ['Both need electricity to push the water', 'Both spray water in the air like rain', 'Both were invented in 2014'], 'Only the material of the pipe is different.', 'The idea is the same: pipes bring water to the plants.'),
    fib(2, 'ICAR stands for Indian Council of Agricultural ____.', ['Research'], 'It is what scientists do.', 'ICAR = Indian Council of Agricultural Research.'),
    wr(1, 2, 'What is the difference between rain-fed and irrigated agriculture?', '**Rain-fed** farming depends only on rain, so a late or weak monsoon can spoil the crop.\n\n**Irrigated** farming brings water from canals, wells, tanks or pipes, so farmers depend less on the monsoon.', 'Where does the water come from?'),
    wr(2, 3, 'Compare drip and sprinkler irrigation.', '- **Drip:** tubes give water slowly, straight to the roots. Very little water is wasted.\n- **Sprinkler:** water is sprayed into the air and falls like rain over the field.\n- **Same:** both are modern methods that use water more efficiently.', 'One point for each, and one thing that is the same.'),
    wr(3, 5, 'Traditional irrigation methods or modern ones: which are better? Give points for both sides.', '**Traditional (phad, bamboo drip, tanks)**\n- Cheap and made from local materials\n- The village shares the water and the work\n- Do little harm to nature\n\n**Modern (drip, sprinkler)**\n- Save a lot of water\n- Work in dry places and give bigger harvests\n- But cost more and need repairs\n\n**My view:** use both. Store rainwater in the old way and water the plants in the new way.', 'Cost, water saved, sharing, harvest. Finish with your own view.'),
  ]),
  ...bank(T(5), [
    mt(1, 'Match Column A with Column B.', [['Kharif crops', 'crops grown during the monsoon'], ['Rabi crops', 'crops grown in winter'], ['Alluvial soil', 'rich soil left by rivers'], ['Terrace farming', 'farming on hillsides'], ['Alpine soil', 'thin, rough, rocky soil'], ['Zaid crops', 'crops grown in summer']], 'Start with the three crop seasons.'),
    mc(1, 'Who is called the architect of the Green Revolution in India?', 'M. S. Swaminathan', ['C. B. Muthamma', 'Surapala', 'Karikala'], 'He received the Bharat Ratna.', 'M. S. Swaminathan is called the architect of the Green Revolution.'),
    mc(2, 'Why do bees matter to farmers?', 'They pollinate the flowers of crops', ['They eat the weeds around the crops', 'They carry water to the dry soil', 'They make fertiliser'], 'Think about flowers and fruit.', 'Without pollination, many crops give no fruit or seeds.'),
    mc(2, 'Why are big machines not useful for many Indian farmers?', 'Their farms are small and machines cost a lot', ['Machines are not allowed on Indian farms', 'Their farms are too big for one machine', 'They have no crops'], 'Average farm = about ¾ hectare.', 'Most machines are made for large farms and are expensive to buy or rent.'),
    mc(3, 'Why do farms in India get smaller with time?', 'Land is divided among family members', ['Soil shrinks in summer', 'The government takes a part each year', 'Rivers wash away the fields'], 'Think of a farmer with three children.', 'Each generation divides the land, so each share is smaller.'),
    yes(2, 'Sustainable farming joins modern methods with traditional wisdom.', 'Is it only old, only new, or both?', 'It takes the good parts of both.'),
    fib(2, 'PM Fasal Bima Yojana gives farmers crop ____.', ['insurance'], 'Bima is a Hindi word. What does it mean?', 'Bima = insurance. It helps farmers if the crop is lost.'),
    wr(1, 2, 'How has modern technology helped farmers? Give two points.', 'Any two:\n- Tractors and harvesters make the work faster and easier.\n- High-yielding seeds give bigger harvests.\n- Drip and sprinkler irrigation save water.\n- Digital technology and weather reports help farmers to plan and to get better prices.', 'Machines, seeds, water, information.'),
    wr(2, 3, 'What were the good and bad effects of the Green Revolution?', '**Good:** harvests of wheat and rice grew a lot, and India became self-sufficient in food.\n\n**Bad:** the soil became poor, groundwater went down, and chemicals polluted soil and water and harmed people, animals and bees.', 'One good side, one bad side.'),
    wr(3, 5, 'Name some challenges that farmers face today. What might be their effect on people?', '**Challenges**\n- Very small farms, so low income\n- Machines, seeds and fertilisers cost a lot\n- Climate change: droughts, heavy rain, rain at the wrong time\n- Falling groundwater and poor soil\n- Loans that are hard to pay back\n\n**Effects on people**\n- Farmers give up farming and look for other work\n- Less food is grown, so prices may go up\n- Farming families may have less money for food, school and health', 'First list the problems, then say what happens to farmers and to us.'),
    wr(3, 5, 'Why is sustainable agriculture important? Write a short note.', '- **Meaning:** growing enough food today without spoiling soil and water for the future.\n- **Why:** too many chemicals made the soil poor and polluted the water. Groundwater is falling.\n- **How:** compost, manure, neem pesticide, crop rotation, drip irrigation.\n- **Example:** Sikkim is the first 100% organic state.\n- **Result:** healthy soil, clean water, safe food, and farming that can go on for a long time.', 'Meaning, why, how, example, result.'),
  ]),
];

export const cards: Card[] = [
  { front: 'What are the 4 parts of agriculture?', back: 'F-A-F-H: **F**arming, **A**nimal husbandry, **F**orestry, **H**orticulture' },
  { front: 'Pisciculture and apiculture', back: 'Pisciculture = rearing **fish**\nApiculture = keeping **bees**' },
  { front: 'What was found at Kalibangan?', back: 'Furrows that show **intercropping**, about 2800 BCE (Rajasthan)' },
  { front: 'Who wrote what? Arthashastra, Brihatsamhita, Vrikshayurveda', back: 'Arthashastra: **Kautilya**\nBrihatsamhita: **Varahamihira** (grafting)\nVrikshayurveda: **Surapala**' },
  { front: '18%, 46%, 75%: what are they?', back: '**18%** of GDP from agriculture\n**46%** of workers\n**75%+** of rural farm workers are women' },
  { front: 'Kharif crops', back: 'Monsoon: **rice, maize, jowar, bajra, sugarcane, groundnut, cotton**' },
  { front: 'Rabi crops', back: 'Winter: **wheat, barley, peas, mustard, gram**' },
  { front: 'Zaid crops', back: 'Summer: **watermelon, cucumber, muskmelon, pumpkin**' },
  { front: 'When do the two monsoons come?', back: 'Southwest: **June–September**\nNortheast: **October–December** (east and south India)' },
  { front: 'What decides which crop grows where?', back: 'S-C-W-T: **S**oil, **C**limate, **W**ater, **T**errain' },
  { front: 'The 6 soils of India', back: '"A Big Red Lorry Drives to the Mountains": **Alluvial, Black, Red, Laterite, Desert, Mountain**' },
  { front: 'Which soil for cotton? Which for tea and coffee?', back: 'Cotton: **black** soil\nTea and coffee: **laterite** soil' },
  { front: 'What is humus?', back: 'Dark matter from dead plants and animals. Rich in nutrients and **holds water**' },
  { front: 'Crop rotation', back: 'A **different crop each season** in the same field, so the soil keeps its nutrients' },
  { front: 'Drip and sprinkler irrigation', back: 'Drip: water slowly **to the roots**\nSprinkler: sprayed like **artificial rain**' },
  { front: 'Phad and bamboo drip', back: 'Phad: shared canals, **Maharashtra**\nBamboo drip: bamboo pipes, **northeast India**' },
  { front: 'What did the Green Revolution bring?', back: 'S-W-F-M: HYV **S**eeds, **W**ater (irrigation), **F**ertilisers and pesticides, **M**achines. 1960s–70s, **M. S. Swaminathan**' },
  { front: 'First 100% organic state', back: '**Sikkim** (banned farm chemicals in 2014)' },
  { front: 'Hydroponics', back: 'Growing plants in **water with nutrients**, without soil' },
  { front: 'Challenges for farmers', back: 'Small farms, costly machines, climate change, falling groundwater, loans' },
];
