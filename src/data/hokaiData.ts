export interface CoffeeOffering {
  id: string;
  editionNumber: string;
  name: string;
  subtitle: string;
  origin: string;
  region: string;
  altitude: string;
  varietal: string;
  process: string;
  roastProfile: string;
  flavourNotes: string[];
  shortDescription: string;
  editorialStory: string;
  image: string;
  imageAlt: string;
  sensory: {
    clarity: number;
    sweetness: number;
    body: number;
    aroma: number;
  };
  ritual: {
    method: string;
    dose: string;
    waterTemp: string;
    extraction: string;
    vessel: string;
  };
}

export interface CraftChapter {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  detailNote: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface CoffeeOrigin {
  id: string;
  code: string;
  shortLabel: string;
  region: string;
  state: string;
  coordinates: string;
  elevation: string;
  harvestWindow: string;
  terroir: string;
  flavourSignature: string;
  story: string;
  mapX: number;
  mapY: number;
  labelDx: number;
  labelDy: number;
  labelAnchor: 'start' | 'middle' | 'end';
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  relatedAnchor?: {
    label: string;
    href: string;
  };
}

export interface ArticleFaq {
  id: string;
  question: string;
  answer: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  urlPath: string;
  category: 'Coffee Culture' | 'Brewing Guide' | 'Coffee Origins';
  seoTitle: string;
  metaDescription: string;
  h1Title: string;
  title: string;
  deck: string;
  author: string;
  authorRole: string;
  date: string;
  isoDate: string;
  readTime: string;
  featured?: boolean;
  keywords: {
    main: string[];
    additional: string;
  };
  image: string;
  imageAlt: string;
  figureCaption: string;
  pullQuote: string;
  introParagraphs: string[];
  sections: ArticleSection[];
  faqSectionId: string;
  faqHeading: string;
  faqs: ArticleFaq[];
}

export interface AtelierSalon {
  city: string;
  district: string;
  address: string;
  hours: string;
  experience: string;
}

export const HOKAI_IMAGES = {
  hero: '/src/assets/images/hero_hokai_pour_1795581788652.jpg',
  story: '/src/assets/images/story_editorial_ritual_1795581789559.jpg',
  kuroReserve: '/src/assets/images/coffee_kuro_reserve_1795581790511.jpg',
  amberBloom: '/src/assets/images/coffee_amber_bloom_1795581794247.jpg',
  nocturneCrema: '/src/assets/images/coffee_nocturne_crema_1795581794790.jpg',
  roastingAtelier: '/src/assets/images/craft_roasting_atelier_1795581795281.jpg',
  highlandTerroir: '/src/assets/images/origins_highland_terroir_1795581796498.jpg',
  brewingCeremony: '/src/assets/images/journal_brewing_ceremony_1795581796194.jpg',
} as const;

export const SIGNATURE_COFFEES: CoffeeOffering[] = [
  {
    id: 'kuro-obsidian',
    editionNumber: 'No. 01',
    name: 'Kuro Obsidian',
    subtitle: 'Private Estate Reserve',
    origin: 'Chikmagalur, Karnataka',
    region: 'Bababudangiri Slopes',
    altitude: '1,650 m',
    varietal: 'SLN 795 & Kent Heirloom',
    process: 'Washed · Raised-Bed Sun Dried',
    roastProfile: 'Light-Medium Architectural',
    flavourNotes: ['White Jasmine', 'Bergamot Zest', 'Wild Forest Honey'],
    shortDescription:
      'Shade-grown along cloud-veiled Bababudangiri slopes, revealing crystalline floral aromatics and an unhurried silken finish.',
    editorialStory:
      'Harvested exclusively at peak Brix ripeness beneath century-old silver oak and cardamom canopies in Chikmagalur, the birthplace of Indian coffee. Slow cast-iron roasting preserves delicate jasmine aromatics while developing a lingering honeyed resonance.',
    image: HOKAI_IMAGES.kuroReserve,
    imageAlt:
      'HOKAI Kuro Obsidian Indian single origin coffee matte black luxury canister with muted gold accent band resting on travertine stone beside Chikmagalur Arabica beans',
    sensory: {
      clarity: 96,
      sweetness: 91,
      body: 68,
      aroma: 98,
    },
    ritual: {
      method: 'Fluted Ceramic Pour-Over',
      dose: '15 g / 250 ml',
      waterTemp: '92 °C',
      extraction: '2 min 45 sec',
      vessel: 'Hand-blown crystal tasting carafe',
    },
  },
  {
    id: 'amber-bloom',
    editionNumber: 'No. 02',
    name: 'Amber Bloom',
    subtitle: 'Single-Valley Filter',
    origin: 'Araku Valley, Andhra Pradesh',
    region: 'Eastern Ghats Highlands',
    altitude: '1,320 m',
    varietal: 'Organic S.9 & Chandragiri',
    process: 'Natural · 21-Day Shade Dried',
    roastProfile: 'Delicate Amber',
    flavourNotes: ['White Peach', 'Candied Orange Blossom', 'Darjeeling Tea'],
    shortDescription:
      'An expressive, luminous infusion of organic Eastern Ghats cherries crafted for unhurried morning reflection.',
    editorialStory:
      'Cultivated by regenerative smallholder collectives across the terraced hills of Araku Valley. Each crimson cherry is turned by hand on raised bamboo beds beneath highland shade, yielding a translucent amber cup layered with ripe stone fruit and radiant citrus aromatics.',
    image: HOKAI_IMAGES.amberBloom,
    imageAlt:
      'HOKAI Amber Bloom Araku Valley Indian single origin pour over coffee glowing inside a fluted crystal glass carafe on warm beige limestone in golden sunlight',
    sensory: {
      clarity: 93,
      sweetness: 94,
      body: 64,
      aroma: 95,
    },
    ritual: {
      method: 'Slow Immersion Dripper',
      dose: '16 g / 260 ml',
      waterTemp: '93 °C',
      extraction: '3 min 05 sec',
      vessel: 'Thin-rimmed porcelain tasting cup',
    },
  },
  {
    id: 'nocturne-crema',
    editionNumber: 'No. 03',
    name: 'Nocturne Crema',
    subtitle: 'Signature Espresso Expression',
    origin: 'Coorg (Kodagu), Karnataka',
    region: 'Brahmagiri Forest Ridge',
    altitude: '1,380 m',
    varietal: 'Selection 9 & Catuai',
    process: 'Anaerobic Honey',
    roastProfile: 'Velvet Espresso',
    flavourNotes: ['Dark Cacao Nib', 'Roasted Hazelnut', 'Caramelized Jaggery'],
    shortDescription:
      'Composed for dense, tiger-striped crema and enveloping dark-chocolate depth without a trace of harsh bitterness.',
    editorialStory:
      'Our flagship Indian espresso expression pairs high-density Kodagu Selection 9 with honey-processed Catuai grown alongside black pepper vines. Extended thermal development in our cast-iron drum roaster builds a syrupy, velvet mouthfeel balanced by toasted hazelnut and warm spice.',
    image: HOKAI_IMAGES.nocturneCrema,
    imageAlt:
      'HOKAI Nocturne Crema Coorg Indian luxury specialty espresso with rich tiger-striped hazelnut crema served in a dark handleless stoneware demitasse on smoked oak and bronze',
    sensory: {
      clarity: 78,
      sweetness: 89,
      body: 96,
      aroma: 90,
    },
    ritual: {
      method: '9-Bar Precision Espresso',
      dose: '19 g / 38 g yield',
      waterTemp: '93.5 °C',
      extraction: '29 sec',
      vessel: 'Pre-warmed basalt stoneware demitasse',
    },
  },
];

export const CRAFT_CHAPTERS: CraftChapter[] = [
  {
    id: 'selection',
    index: '01',
    title: 'Coffee Bean Selection',
    subtitle: 'Top 0.5% Highland Micro-Lots',
    description:
      'Long before heat touches a single seed, our green-coffee directors cup hundreds of micro-lots across high-elevation estates. Only cherries hand-picked at uniform deep-crimson ripeness and dried slowly in thin mountain air enter the HOKAI archive.',
    detailNote:
      'Every lot is graded by density, moisture equilibrium, and zero-defect optical sorting before resting in climate-controlled cedar vaults.',
    metricLabel: 'Minimum Cupping Standard',
    metricValue: '90.5+ SCA',
    image: HOKAI_IMAGES.highlandTerroir,
    imageAlt:
      'Ripe crimson single origin specialty coffee cherries on dewy highland branches overlooking misty volcanic mountain estates at sunrise',
    caption: 'Fig. 01 — Dawn harvest across volcanic terraces above 1,850 meters.',
  },
  {
    id: 'roasting',
    index: '02',
    title: 'Roasting Craftsmanship',
    subtitle: 'Small-Batch Cast-Iron Alchemy',
    description:
      'We roast exclusively in 12-kilogram batches on restored cast-iron drums where radiant thermal mass replaces aggressive convection. Our master roasters listen to the acoustic cadence of first crack and judge caramelization by sight, aroma, and split-second airflow modulation.',
    detailNote:
      'Each harvest receives a bespoke thermal curve tailored to its cellular density so origin character speaks clearly above the roast.',
    metricLabel: 'Small-Batch Capacity',
    metricValue: '12 kg / Drum',
    image: HOKAI_IMAGES.roastingAtelier,
    imageAlt:
      'Small batch roasted luxury specialty coffee beans cooling in a cast iron and antique brass roastery tray with warm aromatic steam rising in natural window light',
    caption: 'Fig. 02 — Post-roast cooling tray at the HOKAI Roasting Atelier.',
  },
  {
    id: 'aroma',
    index: '03',
    title: 'Aroma & Flavour Architecture',
    subtitle: 'Over 800 Volatile Compounds Preserved',
    description:
      'A great coffee unfolds like fine fragrance: an initial dry bouquet of blossom and spice, a luminous heart of stone fruit or cacao as the liquor cools, and a clean, lingering finish that remains on the palate long after the final sip.',
    detailNote:
      'Every batch rests for seven days in nitrogen-flushed vessels to degas gracefully and lock in peak aromatic clarity.',
    metricLabel: 'Controlled Resting Window',
    metricValue: '168 Hours',
    image: HOKAI_IMAGES.nocturneCrema,
    imageAlt:
      'Macro view of velvety golden-brown luxury espresso crema texture highlighting suspended coffee oils inside a matte stoneware cup',
    caption: 'Fig. 03 — Emulsified aromatic oils suspended in velvety micro-crema.',
  },
  {
    id: 'ritual',
    index: '04',
    title: 'Brewing Rituals',
    subtitle: 'Stillness Measured in Seconds',
    description:
      'At HOKAI, preparation is never rushed. Mineral-balanced water heated to the exact degree meets freshly ground coffee in a slow spiral bloom, inviting you to step outside the noise of the day and inhabit five quiet minutes of pure sensory presence.',
    detailNote:
      'From hand-thrown stoneware cups that retain warmth to laminar gooseneck pours, every touchpoint honors the farmer and the craft.',
    metricLabel: 'Optimal Extraction Ratio',
    metricValue: '1 : 16.5',
    image: HOKAI_IMAGES.brewingCeremony,
    imageAlt:
      'Matte black gooseneck kettle pouring hot water in a laminar stream over blooming pour over coffee grounds inside a charcoal ceramic dripper on travertine',
    caption: 'Fig. 04 — Slow laminar pour-over bloom on honed travertine and raw linen.',
  },
];

export const COFFEE_ORIGINS: CoffeeOrigin[] = [
  {
    id: 'chikmagalur',
    code: '01',
    shortLabel: 'Chikmagalur',
    region: 'Chikmagalur, Bababudangiri',
    state: 'Karnataka, India',
    coordinates: '13°25′ N · 75°46′ E',
    elevation: '1,450 – 1,750 m',
    harvestWindow: 'December – February',
    terroir: 'Multi-Tier Silver Oak Shade & Red Loam',
    flavourSignature: 'White jasmine, sweet cardamom, wild forest honey',
    story:
      'The historic birthplace of Indian coffee, where seven heirloom seeds first took root in the 17th century. Sheltered beneath silver oak, wild fig, and pepper canopies, Bababudangiri estates yield luminous, floral Arabica micro-lots with extraordinary clarity.',
    mapX: 414,
    mapY: 314,
    labelDx: 18,
    labelDy: 4,
    labelAnchor: 'start',
  },
  {
    id: 'coorg',
    code: '02',
    shortLabel: 'Coorg',
    region: 'Coorg (Kodagu), Brahmagiri',
    state: 'Karnataka, India',
    coordinates: '12°25′ N · 75°44′ E',
    elevation: '1,150 – 1,450 m',
    harvestWindow: 'November – February',
    terroir: 'Monsoon Cloud Forest & Spice-Intercropped Soil',
    flavourSignature: 'Dark cacao nib, roasted hazelnut, caramelized jaggery',
    story:
      'Nestled along the misty southern spurs of the Western Ghats, multi-generational Kodagu family plantations intercrop dense Arabica with cardamom and Malabar pepper—producing deeply structured, velvety lots ideal for espresso and slow immersion.',
    mapX: 418,
    mapY: 356,
    labelDx: -18,
    labelDy: 4,
    labelAnchor: 'end',
  },
  {
    id: 'araku',
    code: '03',
    shortLabel: 'Araku Valley',
    region: 'Araku Valley, Eastern Ghats',
    state: 'Andhra Pradesh, India',
    coordinates: '18°19′ N · 82°52′ E',
    elevation: '1,100 – 1,350 m',
    harvestWindow: 'December – March',
    terroir: 'Biodynamic Terraced Forest Gardens',
    flavourSignature: 'White peach, candied orange blossom, Darjeeling tea',
    story:
      'Stewarded by indigenous farming communities practicing 100% organic, regenerative agroforestry across cool Eastern Ghats valleys. Hand-sorted crimson cherries dried slowly on raised bamboo beds deliver translucent stone-fruit sweetness and crisp floral lift.',
    mapX: 604,
    mapY: 224,
    labelDx: 18,
    labelDy: 4,
    labelAnchor: 'start',
  },
  {
    id: 'nilgiris',
    code: '04',
    shortLabel: 'Nilgiris',
    region: 'Nilgiris & Yercaud Highlands',
    state: 'Tamil Nadu, India',
    coordinates: '11°29′ N · 76°44′ E',
    elevation: '1,500 – 1,900 m',
    harvestWindow: 'January – March',
    terroir: 'High-Altitude Blue Mountain Mist & Slate Loam',
    flavourSignature: 'Bergamot zest, red plum, silky milk chocolate',
    story:
      'High above southern India’s famed tea valleys, cool mountain nights slow cherry maturation to an unhurried pace. These rare, high-density Nilgiri and Shevaroy micro-lots offer sparkling citrus acidity and an exquisitely clean, lingering finish.',
    mapX: 456,
    mapY: 396,
    labelDx: 18,
    labelDy: 4,
    labelAnchor: 'start',
  },
];

export const FARM_TO_CUP_STAGES = [
  {
    step: '01',
    title: 'Selective Harvest',
    detail:
      'Multiple hand-picked passes across high-altitude estates, taking only deep-crimson cherries at peak sugar density.',
  },
  {
    step: '02',
    title: 'Micro-Lot Drying',
    detail:
      'Spring-water washing and 18 to 24 days of shaded raised-bed drying to lock in delicate volatile aromatics.',
  },
  {
    step: '03',
    title: 'Atelier Roasting',
    detail:
      '12 kg cast-iron drum curves calibrated by sound, colorimetry, and sensory cupping.',
  },
  {
    step: '04',
    title: 'The Quiet Ritual',
    detail:
      'Prepared with mineral-tuned water and sculptural ceramicware to honor every mile of provenance.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'pour-over-coffee-brewing-guide',
    slug: 'pour-over-coffee-brewing-guide',
    urlPath: '/journal/pour-over-coffee-brewing-guide',
    category: 'Brewing Guide',
    seoTitle: 'Pour Over Coffee Brewing Guide & Best Ratio | HOKAI',
    metaDescription:
      'Master pour over coffee with HOKAI’s step-by-step pour over brewing guide covering grind size, 92°C bloom technique, and the best coffee to water ratio.',
    h1Title:
      'The Complete Pour Over Coffee Brewing Guide: Mastering Extraction and the Best Coffee to Water Ratio',
    title: 'The Complete Pour Over Coffee Brewing Guide',
    deck: 'How water chemistry, medium-fine grind uniformity, 92°C laminar pouring, and the best coffee to water ratio unlock luminous single-origin clarity.',
    author: 'Claire Moreau',
    authorRole: 'Head of Brewing Research, HOKAI',
    date: 'November 2026',
    isoDate: '2026-11-18',
    readTime: '8 min read',
    featured: true,
    keywords: {
      main: ['pour over coffee', 'pour over brewing guide'],
      additional: 'best coffee to water ratio',
    },
    image: HOKAI_IMAGES.brewingCeremony,
    imageAlt:
      'Step-by-step pour over coffee brewing guide demonstration using a matte black gooseneck kettle pouring 92°C water over blooming specialty grounds in a ceramic dripper',
    figureCaption:
      'Fig. 01 — First laminar bloom saturation at 92 °C inside a fluted charcoal ceramic dripper on honed travertine.',
    pullQuote:
      'A translucent cup of pour over coffee is never accidental; it is the quiet harmony of mineral water, uniform grind geometry, and an unhurried hand.',
    introParagraphs: [
      'Among every manual preparation method in modern coffee culture, pour over coffee remains the purest lens for tasting terroir. Unlike pressurized espresso or full-immersion steepers, gravity-fed paper filtration removes heavy suspended lipids while preserving delicate floral esters, bright organic acids, and crystalline sweetness. When brewed with precision, a washed Chikmagalur or organic Araku Valley micro-lot drinks with the grace and layered perfume of a grand cru Darjeeling.',
      'Yet many home brewers find pour over coffee deceptively fickle—one morning delivers jasmine and white peach, while the next turns hollow or astringent. In this comprehensive pour over brewing guide, the HOKAI research bar distills years of sensory calibration into a repeatable architecture covering water composition, grind size, laminar pour mechanics, and the best coffee to water ratio for high-altitude Indian specialty harvests.',
    ],
    sections: [
      {
        id: 'water-chemistry',
        heading: '1. Water Chemistry & Temperature: The Unseen 98.5% of Pour Over Coffee',
        paragraphs: [
          'Finished pour over coffee is roughly 98.5% water, which means no bean—however rare—can rise above the mineral balance of the liquid extracting it. Hard tap water loaded with excessive bicarbonate buffers away bright citrus and stone-fruit acidity, leaving the cup flat and chalky. Conversely, distilled or reverse-osmosis water stripped of all minerals lacks the magnesium and calcium ions needed to bind flavor compounds out of roasted coffee cells.',
          'At HOKAI’s Bandra West, Indiranagar, and Mehrauli cafés, we calibrate brewing water to 65–85 ppm total dissolved solids (TDS) with gentle magnesium-forward hardness and low alkalinity around 25–35 ppm. Pair that soft mineral canvas with a kettle temperature between 91 °C and 93 °C for light-to-medium single-origin roasts; cooler water around 89 °C suits darker or intensely processed natural coffees so delicate aromatics never scorch.',
        ],
        relatedAnchor: {
          label: 'Explore HOKAI’s four-stage brewing and roasting craft',
          href: '/#craft',
        },
      },
      {
        id: 'best-coffee-to-water-ratio',
        heading: '2. Finding the Best Coffee to Water Ratio and Precision Grind Size',
        paragraphs: [
          'The single fastest way to elevate your daily cup is replacing volume scoops with a 0.1-gram digital scale. Because high-elevation shade-grown beans from Chikmagalur or the Nilgiris are significantly denser than low-grown commodity lots, a tablespoon of highland Arabica weighs far more than a tablespoon of dark-roasted commercial blend. Weighing both dose and water removes guesswork completely.',
          'For balanced clarity and silky sweetness, the best coffee to water ratio for pour over coffee is 1:16 to 1:16.5—specifically 15 grams of freshly ground coffee to 250 grams of water. Prefer a slightly more concentrated, tea-syrup body? Tighten the ratio to 1:15 (16 grams to 240 grams). For delicate floral harvests such as our Kuro Obsidian from Bababudangiri, lengthening the ratio to 1:17 opens up jasmine and bergamot top notes without thinning the finish.',
          'Match that ratio with a medium-fine burr grind resembling fine caster sugar or coarse table salt. If your total drawdown finishes under 2 minutes 15 seconds and tastes sour or watery, adjust two clicks finer. If drawdown stalls past 3 minutes 30 seconds and finishes dry or bitter, step slightly coarser and pour more gently so fines do not migrate into the paper filter.',
        ],
        image: {
          src: HOKAI_IMAGES.amberBloom,
          alt: 'Luminous amber pour over coffee inside a hand-blown fluted crystal carafe demonstrating optimal 1:16.5 coffee to water extraction clarity',
          caption:
            'Fig. 02 — Translucent amber clarity achieved with a 15 g to 250 ml (1:16.5) pour over coffee ratio.',
        },
        relatedAnchor: {
          label: 'See recommended pour-over parameters in Our Coffee archive',
          href: '/#collection',
        },
      },
      {
        id: 'laminar-pour-technique',
        heading: '3. Step-by-Step Laminar Pour Over Brewing Guide (0:00 to 2:45)',
        paragraphs: [
          'Begin by seating a bleached or oxygen-cleansed fluted paper filter inside your ceramic dripper and rinsing it thoroughly with hot water. This removes papery taste and pre-warms both the brewer and glass carafe so thermal stability holds from the first drop to the last. Discard the rinse water, add 15 grams of freshly ground single-origin coffee, and gently tap the brewer so the dry bed sits completely level.',
          'At 0:00, start your timer and pour 45 grams of 92 °C water (three times the coffee weight) in slow, tight concentric spirals from the center outward, ensuring every particle is saturated within 10 seconds. Allow the coffee to bloom undisturbed until 0:45 as trapped carbon dioxide escapes in a fragrant, rising dome—this degassing pause prevents channeling during the main extraction.',
          'At 0:45, resume pouring in a quiet, unbroken vertical stream held roughly 3 centimeters above the slurry until the scale reaches 150 grams by 1:25. Let the liquid level drop halfway, then execute a final gentle center-to-spiral pour to 250 grams by 1:55. Give the dripper one tiny horizontal swirl to flatten the bed and allow the brew to drain cleanly between 2:40 and 2:55. Swirl the finished carafe and wait sixty seconds before sipping—complex citrus and honey notes blossom dramatically as the liquor cools toward 62 °C.',
        ],
        relatedAnchor: {
          label: 'Read how Indian highland terroir shapes the beans in your dripper',
          href: '/journal/single-origin-coffee-guide-terroir',
        },
      },
    ],
    faqSectionId: 'faq-pour-over-coffee',
    faqHeading: 'Frequently Asked Questions About Pour Over Coffee',
    faqs: [
      {
        id: 'faq-po-1',
        question: 'What is the best coffee to water ratio for pour over coffee?',
        answer:
          'The best coffee to water ratio for pour over coffee is 1:16 to 1:16.5—for example, 15 grams of medium-fine ground specialty coffee to 250 ml of water. Use 1:15 for a richer body or 1:17 for delicate floral single-origin harvests.',
      },
      {
        id: 'faq-po-2',
        question: 'What water temperature should I use when following a pour over brewing guide?',
        answer:
          'Heat soft, mineral-balanced water to 91 °C–93 °C (196 °F–199 °F) for light-to-medium specialty roasts. For darker roasts or heavily fermented natural coffees, lower the temperature to 88 °C–90 °C to prevent bitter over-extraction.',
      },
      {
        id: 'faq-po-3',
        question: 'Why is the 45-second bloom essential in pour over coffee?',
        answer:
          'Freshly roasted coffee holds trapped carbon dioxide gas that repels brewing water. Pouring 3x the coffee weight in water and pausing for 45 seconds releases that gas evenly so the remaining water extracts sugars and aromatics uniformly.',
      },
      {
        id: 'faq-po-4',
        question: 'How long should a complete pour over coffee brew take?',
        answer:
          'A single-cup 15 g / 250 ml pour over coffee should finish draining between 2 minutes 35 seconds and 3 minutes 05 seconds. Faster drawdowns typically indicate a grind that is too coarse, while brews over 3 minutes 30 seconds suggest the grind is too fine.',
      },
      {
        id: 'faq-po-5',
        question: 'What kind of Indian coffee beans work best for pour over brewing?',
        answer:
          'High-altitude washed or honey-processed Indian single origin Arabica beans—such as Bababudangiri (Chikmagalur), organic Araku Valley, Coorg Selection 9, and Nilgiri highland micro-lots—shine brightest in pour over coffee because paper filtration highlights their jasmine, stone-fruit, and spice clarity.',
      },
    ],
  },
  {
    id: 'single-origin-coffee-guide-terroir',
    slug: 'single-origin-coffee-guide-terroir',
    urlPath: '/journal/single-origin-coffee-guide-terroir',
    category: 'Coffee Origins',
    seoTitle: 'Single Origin Coffee & Indian Specialty Coffee Beans | HOKAI',
    metaDescription:
      'Explore how shade canopies, monsoon mist, and elevation define Indian single origin coffee and specialty coffee beans from Chikmagalur, Coorg, Araku, and Nilgiris.',
    h1Title:
      'Single Origin Coffee Explained: How Indian Highland Terroir Shapes Specialty Coffee Beans',
    title: 'Single Origin Coffee & Indian Highland Terroir',
    deck: 'From mist-veiled Chikmagalur ridges and Coorg spice estates to Araku Valley and the Nilgiris, discover why India’s shade-grown micro-lots define luxury specialty coffee beans.',
    author: 'Aarav Kulkarni',
    authorRole: 'Director of Green Coffee & Provenance, HOKAI',
    date: 'October 2026',
    isoDate: '2026-10-24',
    readTime: '9 min read',
    keywords: {
      main: ['single origin coffee', 'specialty coffee beans'],
      additional: 'high altitude arabica coffee',
    },
    image: HOKAI_IMAGES.highlandTerroir,
    imageAlt:
      'High altitude Indian single origin coffee estate in the Western Ghats shrouded in golden sunrise mist with ripe crimson specialty Arabica coffee cherries',
    figureCaption:
      'Fig. 01 — Dawn mist rolling across shade-grown Western Ghats terraces above 1,500 meters where dense Indian specialty coffee beans mature slowly.',
    pullQuote:
      'Blends are designed for predictability; Indian single origin coffee is curated for honesty—an unedited portrait of monsoon mist, forest canopy, and heritage estate craft.',
    introParagraphs: [
      'When wine collectors speak of Burgundy or Darjeeling connoisseurs speak of first-flush gardens, they speak first of terroir: the unmistakable fingerprint of bedrock, canopy shade, rainfall, and micro-climate captured inside a harvest. Single origin coffee brings that exact same provenance discipline to India’s storied mountain estates. Rather than combining anonymous beans to mask defects and produce a uniform dark roast, a true single-origin lot traces back to one specific Indian hill range, family estate, or single high-elevation parcel.',
      'Unique in the coffee-growing world, almost all Indian specialty coffee beans flourish beneath multi-tier native forest shade intercropped with cardamom, black pepper, and silver oak. Below, we explore the ecological and agricultural forces that turn Indian high altitude Arabica coffee into one of the world’s most distinctive luxury cups.',
    ],
    sections: [
      {
        id: 'what-defines-single-origin',
        heading: '1. Single Origin Coffee vs. Blends: Transparency and Forest-Shade Clarity',
        paragraphs: [
          'Commercial coffee blends exist primarily to stabilize price and create a uniform flavor profile year-round, often roasting darker to smooth out inconsistent green quality. Single origin coffee flips that philosophy on its head. Because each estate harvest is seasonal—picked during cool winter mornings between November and March—roasters honor what makes that exact hillside distinctive rather than forcing it into a template.',
          'At HOKAI, our green-coffee program partners directly with heritage estates across Karnataka, Andhra Pradesh, and Tamil Nadu, selecting only specialty coffee beans scoring 90.5 points or higher on the Specialty Coffee Association (SCA) scale with zero primary defects.',
        ],
        relatedAnchor: {
          label: 'Trace every Indian harvest on the interactive HOKAI Origins Atlas',
          href: '/#origins',
        },
      },
      {
        id: 'high-altitude-arabica-density',
        heading: '2. Why High Altitude Arabica Coffee Under Indian Shade Tastes More Complex',
        paragraphs: [
          'Elevation combined with dense canopy shade is India’s signature multiplier of cup complexity. Between 1,200 and 1,900 meters across the Western and Eastern Ghats, filtered sunlight and cool mountain nights slow the metabolic ripening of the coffee cherry. Instead of maturing hastily under harsh exposed sun, the fruit stays on the branch for extra weeks, drawing sucrose, delicate organic acids, and floral aromatics deeply into the seed.',
          'This unhurried maturation produces physically denser high altitude Arabica coffee beans with a tight center cut. Inside our Mumbai cast-iron drum roaster, high-density seeds absorb radiant heat evenly, allowing master roasters to caramelize natural sugars thoroughly without charring delicate jasmine and cardamom-blossom notes.',
        ],
        image: {
          src: HOKAI_IMAGES.kuroReserve,
          alt: 'HOKAI single origin Kuro Obsidian specialty coffee beans from Chikmagalur Karnataka displayed beside a matte black luxury coffee tin on travertine stone',
          caption:
            'Fig. 02 — High-density Bababudangiri SLN 795 & Kent micro-lots grown at 1,650 meters in Chikmagalur.',
        },
      },
      {
        id: 'indian-terroirs-explained',
        heading: '3. India’s Four Iconic Single Origin Terroirs: Chikmagalur, Coorg, Araku, and Nilgiris',
        paragraphs: [
          'Each Indian hill range expresses an unmistakable sensory signature. In Chikmagalur’s Bababudangiri hills—where coffee first arrived in India in 1670—high-altitude silver oak estates yield SLN 795 and heirloom Kent lots redolent of white jasmine, bergamot zest, and wild forest honey. Southward in Coorg (Kodagu), monsoon-fed estates intercropped with Malabar pepper and cardamom nurture Selection 9 harvests layered with dark cacao nib, roasted hazelnut, and caramelized jaggery.',
          'Across the peninsula in Andhra Pradesh’s Araku Valley, regenerative tribal forest gardens along the Eastern Ghats produce organic, biodynamic Arabica brimming with white peach, orange blossom, and Darjeeling-like clarity. And along the cloud-draped Nilgiris and Yercaud ridges of Tamil Nadu up to 1,900 meters, crisp mountain air yields luminous, plum-and-bergamot lots cherished for slow pour-over ceremonies.',
        ],
        relatedAnchor: {
          label: 'Learn how to brew Indian single-origin beans with our Pour Over Guide',
          href: '/journal/pour-over-coffee-brewing-guide',
        },
      },
      {
        id: 'processing-methods-explained',
        heading: '4. Washed, Natural, and Honey Processing: Shaping the Final Cup',
        paragraphs: [
          'Once hand-picked at peak crimson ripeness, how an estate separates the seed from the fruit profoundly steers the flavor architecture of specialty coffee beans. Washed (wet) processing uses cool mountain spring water and raised-bed sun drying to produce crystalline clarity and transparent floral elegance. Natural (dry) processing dries the entire whole cherry intact under filtered shade for up to three weeks, infusing the seed with lush ripe stone fruit and sweet spiced warmth.',
          'Honey and controlled anaerobic honey processes bridge both worlds—retaining a measured layer of golden fruit mucilage during drying to cultivate syrupy body and velvety cocoa depth without sacrificing clean aromatic lift.',
        ],
        relatedAnchor: {
          label: 'Explore the HOKAI Signature Coffee Collection',
          href: '/#collection',
        },
      },
    ],
    faqSectionId: 'faq-single-origin-coffee',
    faqHeading: 'Frequently Asked Questions About Single Origin Coffee',
    faqs: [
      {
        id: 'faq-so-1',
        question: 'What does single origin coffee mean in India?',
        answer:
          'Single origin coffee means the beans come from one specific Indian coffee-growing region, estate, or hillside parcel—such as Bababudangiri in Chikmagalur, Coorg, Araku Valley, or the Nilgiris—preserving the pure flavor character of its soil, shade canopy, and harvest season.',
      },
      {
        id: 'faq-so-2',
        question: 'Why are shade-grown Indian high altitude specialty coffee beans unique?',
        answer:
          'Unlike sun-exposed plantations elsewhere, Indian high altitude Arabica coffee grows beneath biodiverse native forest canopies alongside cardamom and pepper vines. Cooler filtered light slows cherry ripening, building denser beans with balanced sweetness, floral elegance, and velvety low-bitterness body.',
      },
      {
        id: 'faq-so-3',
        question: 'Which Indian single origin coffee is best for pour over vs. espresso?',
        answer:
          'Washed Chikmagalur (Bababudangiri), organic Araku Valley, and high-elevation Nilgiri micro-lots excel in pour over coffee due to their floral and stone-fruit clarity, while honey-processed Coorg (Kodagu) Selection 9 lots produce rich, chocolate-and-hazelnut single-origin espresso.',
      },
      {
        id: 'faq-so-4',
        question: 'How does processing affect the taste of specialty coffee beans?',
        answer:
          'Washed coffees emphasize tea-like clarity, citrus brightness, and floral elegance; natural-processed coffees deliver fuller body and sweet ripe-fruit intensity; honey-processed coffees balance velvety sweetness with clean chocolate and warm spice notes.',
      },
      {
        id: 'faq-so-5',
        question: 'How should I store single origin coffee beans at home?',
        answer:
          'Store whole specialty coffee beans in an opaque, airtight canister away from direct sunlight, heat, and monsoon humidity at room temperature. Grind only the exact weight you need immediately before brewing to preserve volatile aromatics.',
      },
    ],
  },
  {
    id: 'luxury-specialty-coffee-ritual-culture',
    slug: 'luxury-specialty-coffee-ritual-culture',
    urlPath: '/journal/luxury-specialty-coffee-ritual-culture',
    category: 'Coffee Culture',
    seoTitle: 'Luxury Coffee & Specialty Coffee Ritual Culture | HOKAI',
    metaDescription:
      'Discover how luxury coffee and small batch roasted specialty coffee transform daily caffeine into a mindful sensory ritual across India and global cafés.',
    h1Title:
      'The Art of Luxury Coffee: Why Small Batch Specialty Coffee Is Redefining the Morning Ritual',
    title: 'Luxury Coffee & the Architecture of the Morning Ritual',
    deck: 'Why discerning drinkers across Mumbai, Bengaluru, and global design capitals are replacing hurried caffeine habits with small batch roasted specialty coffee rituals.',
    author: 'Kenji Takahashi',
    authorRole: 'Founder & Creative Director, HOKAI',
    date: 'September 2026',
    isoDate: '2026-09-15',
    readTime: '7 min read',
    keywords: {
      main: ['specialty coffee', 'luxury coffee'],
      additional: 'small batch roasted coffee',
    },
    image: HOKAI_IMAGES.story,
    imageAlt:
      'Luxury specialty coffee served in a handmade charcoal ceramic cup on honed travertine stone beside roasted beans and antique brass spoon in morning sunlight',
    figureCaption:
      'Fig. 01 — Morning light, stoneware warmth, and quiet presence at the HOKAI private tasting table.',
    pullQuote:
      'True luxury coffee is never measured in spectacle or excess; it is measured in the rare permission to give five quiet minutes your undivided attention.',
    introParagraphs: [
      'For decades, modern cities treated coffee as an industrial utility—something dark, scalding, and anonymous consumed in paper cups between meetings. Yet a quiet cultural transformation is unfolding from Bandra West in Mumbai and Indiranagar in Bengaluru to Kyoto and Milan. Architects, perfumers, entrepreneurs, and collectors are reclaiming coffee as an intimate daily ceremony on par with fine tea, horology, and vintage wine.',
      'At the center of this movement lies luxury coffee: not gold-dusted novelty, but an uncompromising devotion to agricultural rarity, small batch roasted coffee craftsmanship, architectural quietude, and sensory mindfulness. Here is why specialty coffee culture has become one of contemporary life’s most grounding rituals.',
    ],
    sections: [
      {
        id: 'from-caffeine-to-ceremony',
        heading: '1. From Utilitarian Caffeine to Mindful Luxury Coffee Ceremony',
        paragraphs: [
          'Neuroscience and centuries of contemplative tea practice agree on a simple observation: how we begin the first twenty minutes of our morning sets the cognitive tempo for everything that follows. Rushing through bitter instant caffeine triggers haste before the day has properly started. Preparing specialty coffee deliberately—weighing whole beans, smelling the dry fragrance as steel burrs glide through them, and watching amber liquor stream into a warm stoneware cup—anchors the senses in the present moment.',
          'Luxury coffee strips away distraction so you can taste nuance. When a cup is free of burnt bitterness and defect astringency, it no longer needs syrups or heavy sugar to disguise it; its natural sweetness and floral perfume invite slower, smaller sips.',
        ],
        relatedAnchor: {
          label: 'Read the HOKAI brand philosophy',
          href: '/#story',
        },
      },
      {
        id: 'small-batch-roasting-craft',
        heading: '2. Inside Small Batch Roasted Coffee: Cast-Iron Precision Over Industrial Volume',
        paragraphs: [
          'Industrial roasters process hundreds of kilograms per hour using high-velocity hot air, prioritizing speed and dark visual uniformity over cellular delicacy. Small batch roasted coffee takes the opposite path. At HOKAI, we roast strictly in 12-kilogram cast-iron drum batches where radiant heat transfers gently into the core of each high-density bean.',
          'Our roasters track bean-probe temperature curves alongside traditional sensory craft—listening to the acoustic cadence of first crack, smelling the shift from hay and toasted almond to blossom and caramelized cacao, and resting every roasted lot for 168 hours in nitrogen-flushed vaults so volatile aromatics settle into peak clarity.',
        ],
        image: {
          src: HOKAI_IMAGES.roastingAtelier,
          alt: 'Small batch roasted specialty coffee beans cooling in a cast iron and antique brass tray inside the HOKAI luxury coffee roastery',
          caption:
            'Fig. 02 — Twelve-kilogram cast-iron small batch roasted coffee resting on perforated brass.',
        },
        relatedAnchor: {
          label: 'Discover the science of single-origin harvests',
          href: '/journal/single-origin-coffee-guide-terroir',
        },
      },
      {
        id: 'stoneware-and-sensory-design',
        heading: '3. Tactile Vessels, Café Architecture, and India’s Specialty Coffee Renaissance',
        paragraphs: [
          'Sensory perception begins through touch long before coffee touches the tongue. A flared stoneware rim guides velvety espresso crema across the full palate to highlight dark chocolate body, whereas a narrow tulip crystal vessel funnels volatile jasmine and bergamot aromatics directly toward the nose. That is why HOKAI commissions handleless basalt-glazed cups whose raw mineral texture lets both palms feel the exact moment the brew cools into its sweetest 60 °C drinking window.',
          'Across urban India, a new generation of specialty coffee connoisseurs is embracing this elevated ritual—pairing world-class international micro-lots with celebrated Indian highland estates inside calm, architectural café spaces. Whether experienced at our Bandra West, Indiranagar, or Mehrauli tasting counters or recreated calmly at your own morning table, luxury specialty coffee proves that ordinary moments deserve extraordinary craft.',
        ],
        relatedAnchor: {
          label: 'Master your home ceremony with our Pour Over Brewing Guide',
          href: '/journal/pour-over-coffee-brewing-guide',
        },
      },
    ],
    faqSectionId: 'faq-luxury-specialty-coffee',
    faqHeading: 'Frequently Asked Questions About Luxury & Specialty Coffee',
    faqs: [
      {
        id: 'faq-lc-1',
        question: 'What makes luxury coffee different from regular supermarket coffee?',
        answer:
          'Luxury specialty coffee uses traceable top-tier Arabica micro-lots scoring 85–90+ SCA points, hand-picked at peak ripeness and small-batch roasted to highlight delicate floral, fruit, and cacao flavors—whereas supermarket coffee relies on mass-harvested commodity blends roasted dark to mask defects.',
      },
      {
        id: 'faq-lc-2',
        question: 'Why does small batch roasted coffee taste fresher and cleaner?',
        answer:
          'Roasting in small 10–15 kg batches gives the roaster split-second control over airflow and heat transfer, caramelizing natural sugars evenly without scorching delicate aromatic oils. Smaller batches also move rapidly from roaster to cup at peak freshness.',
      },
      {
        id: 'faq-lc-3',
        question: 'What defines specialty coffee according to industry standards?',
        answer:
          'Specialty coffee is officially defined by the Specialty Coffee Association (SCA) as Arabica coffee with zero primary defects that scores 80 points or higher out of 100 during blind sensory cupping. Luxury houses like HOKAI curate rare micro-lots scoring 90.5+ points.',
      },
      {
        id: 'faq-lc-4',
        question: 'How does cup material affect the flavor of specialty coffee?',
        answer:
          'Cup shape, rim thickness, and material directly influence aroma concentration and temperature retention. Thin porcelain and fluted crystal accentuate bright floral notes in pour-over coffee, while thick pre-warmed stoneware enhances perceived sweetness and velvety body in espresso.',
      },
      {
        id: 'faq-lc-5',
        question: 'Where can I experience HOKAI’s specialty coffee tastings in India?',
        answer:
          'Guests can experience guided single-origin pour-over flights and signature espresso rituals at HOKAI’s flagship Indian cafés in Mumbai (Bandra West), Bengaluru (Indiranagar), and New Delhi (Mehrauli).',
      },
    ],
  },
];

export const ATELIER_SALONS: AtelierSalon[] = [
  {
    city: 'Mumbai',
    district: 'Bandra West',
    address: '16th Road, Pali Hill, Bandra West, Mumbai 400050',
    hours: 'Daily · 8:30 AM – 10:30 PM',
    experience:
      'Flagship Indian café & slow-brew bar · Chikmagalur & international single-origin flights in handcrafted stoneware',
  },
  {
    city: 'Bengaluru',
    district: 'Indiranagar',
    address: '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    hours: 'Daily · 8:00 AM – 10:00 PM',
    experience:
      'Courtyard café & micro-roastery · Estate pour-over counter and artisanal Indian café pairings',
  },
  {
    city: 'New Delhi',
    district: 'Mehrauli',
    address: 'One Style Mile, Kalka Das Marg, Mehrauli, New Delhi 110030',
    hours: 'Tue – Sun · 9:00 AM – 10:00 PM',
    experience:
      'Heritage stone tasting salon · Signature espresso bar & seasonal highland coffee archive',
  },
];
