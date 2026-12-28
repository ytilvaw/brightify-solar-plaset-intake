import { faqPageJsonLd, type FaqEntry } from './faq'
import { SITE_URL } from './business'

export const GUIDES_UPDATED_ISO = '2026-12-28'
export const GUIDES_UPDATED_DISPLAY = 'December 28, 2026'
export const GUIDES_BYLINE = `Brightify Solar · Updated ${GUIDES_UPDATED_DISPLAY}`

export const PRICE_DISCLAIMER =
  `Listed retail prices on brightifysolar.com as of ${GUIDES_UPDATED_DISPLAY}, taken from the product pages and the retail price list. The site notes that panel prices are tiered by quantity (20 or more, and 10 to 19) and that stock changes daily, so confirm current pricing for your quantity before ordering. Tax not included.`

export interface GuideLink {
  href: string
  label: string
  note?: string
}

export interface GuideTable {
  caption?: string
  headers: string[]
  rows: { cells: Array<string | { href: string; label: string } | { href: string; label: string; suffix: string }> }[]
  note?: string
}

export interface GuideSection {
  heading: string
  paragraphs?: string[]
  links?: GuideLink[]
  table?: GuideTable
  extraParagraphs?: string[]
}

export interface GuidePageData {
  path: string
  title: string
  description: string
  h1: string
  breadcrumb: string
  kicker: string
  lead: string[]
  actions?: GuideLink[]
  sections: GuideSection[]
  faqs: FaqEntry[]
  jsonLd: unknown[]
}

function articleJsonLd(opts: {
  path: string
  headline: string
  description: string
  about: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${SITE_URL}${opts.path}#article`,
    headline: opts.headline,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    mainEntityOfPage: `${SITE_URL}${opts.path}`,
    inLanguage: 'en-US',
    datePublished: GUIDES_UPDATED_ISO,
    dateModified: GUIDES_UPDATED_ISO,
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    about: opts.about,
    image: `${SITE_URL}/brightify-og.jpg`,
  }
}

export const GUIDES_HUB = {
  path: '/guides',
  title: 'Bay Area Solar Panel Buying Guides | Brightify Solar',
  description:
    'Guides to buying solar panels, batteries and equipment in the Bay Area: South Bay, East Bay and Peninsula pickup, brand comparisons and pricing.',
  h1: 'Bay Area Solar Panel Buying & Pickup Guides',
  lead:
    'Brightify Solar is a Bay Area solar equipment supplier at 1122 Traughber St, Milpitas, CA 95035, selling solar panels, inverters, batteries, racking and DIY solar kits, with local pickup in Milpitas and Newark. These guides explain how to buy and pick up solar equipment across the Bay Area and compare popular panel and battery models using our current listed retail prices.',
  regional: [
    {
      href: '/guides/south-bay-solar-panels',
      label: 'South Bay solar panels: buying and pickup guide',
      note: 'Milpitas, San Jose, Santa Clara, Sunnyvale, Cupertino, Mountain View',
    },
    {
      href: '/guides/east-bay-solar-panels',
      label: 'East Bay solar panels: buying and pickup guide',
      note: 'Fremont, Newark, Hayward, Oakland, Berkeley, Livermore, Pleasanton, Walnut Creek',
    },
    {
      href: '/guides/peninsula-solar-panels',
      label: 'Peninsula solar panels: buying and pickup guide',
      note: 'Palo Alto, Redwood City, San Mateo, San Carlos, Menlo Park, San Francisco',
    },
  ] satisfies GuideLink[],
  comparisons: [
    {
      href: '/guides/ja-solar-vs-trina-vs-jinko-bay-area',
      label: 'JA Solar vs Trina vs Jinko solar panels in the Bay Area',
    },
    {
      href: '/guides/tesla-powerwall-3-vs-eg4-battery-bay-area',
      label: 'Tesla Powerwall 3 vs EG4 batteries in the Bay Area',
    },
  ] satisfies GuideLink[],
  shop: [
    { href: '/bay-area-solar-panels', label: 'Bay Area solar panels and local pickup' },
    { href: '/solar-panels', label: 'Solar panels' },
    { href: '/batteries', label: 'Solar batteries' },
    { href: '/price-list', label: 'Retail price list' },
    { href: '/faq', label: 'FAQ' },
    { href: '/design', label: 'Permit plansets' },
  ] satisfies GuideLink[],
}

export const GUIDES_HUB_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': 'https://brightifysolar.com/guides#page',
  url: 'https://brightifysolar.com/guides',
  name: 'Bay Area Solar Panel Buying & Pickup Guides',
  description:
    'Guides to buying solar panels, batteries and equipment in the Bay Area: South Bay, East Bay and Peninsula pickup, brand comparisons and pricing.',
  inLanguage: 'en-US',
  isPartOf: { '@id': 'https://brightifysolar.com/#website' },
  publisher: { '@id': 'https://brightifysolar.com/#organization' },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        url: 'https://brightifysolar.com/guides/south-bay-solar-panels',
        name: 'South Bay Solar Panels: Buying & Pickup Guide',
      },
      {
        '@type': 'ListItem',
        position: 2,
        url: 'https://brightifysolar.com/guides/east-bay-solar-panels',
        name: 'East Bay Solar Panels: Buying & Pickup Guide',
      },
      {
        '@type': 'ListItem',
        position: 3,
        url: 'https://brightifysolar.com/guides/peninsula-solar-panels',
        name: 'Peninsula Solar Panels: Buying & Pickup Guide',
      },
      {
        '@type': 'ListItem',
        position: 4,
        url: 'https://brightifysolar.com/guides/ja-solar-vs-trina-vs-jinko-bay-area',
        name: 'JA Solar vs Trina vs Jinko Solar Panels: Bay Area Comparison',
      },
      {
        '@type': 'ListItem',
        position: 5,
        url: 'https://brightifysolar.com/guides/tesla-powerwall-3-vs-eg4-battery-bay-area',
        name: 'Tesla Powerwall 3 vs EG4 Batteries: Bay Area Comparison',
      },
    ],
  },
}

const PICKUP_PARAS = [
  'Brightify Solar offers local pickup in Milpitas and Newark in the Bay Area. Call ahead at (408) 464-3739 so your order is staged before you arrive at 1122 Traughber St, Milpitas, CA 95035. Brightify Solar is open Mon–Sun, 9:00 AM – 6:00 PM.',
  'Nationwide pallet shipping is available for panels, batteries, inverters, racking and DIY kits; estimated pallet shipping within California is $300 per pallet.',
  'Retail panel orders have a minimum of 10 panels, and wholesale orders have a minimum of one pallet. Panel prices are tiered by quantity: 20 or more, and 10 to 19. See the retail price list for current prices. Contractors and installers can ask for wholesale pricing.',
]

const BRANDS_PARA =
  "Brightify Solar's catalog lists 15 modules from Sunplus, Risen Energy, HT-SAAE, Znshine Solar, Trina Solar, JA Solar and Jinko Solar, including N-Type TOPCon, all-black and bifacial panels for residential and commercial use. Compare JA Solar, Trina and Jinko in our JA Solar vs Trina vs Jinko guide, or browse all solar panels."

const COST_PARAS = [
  'Brightify Solar lists retail prices for 15 solar panels from 435 W to 585 W. Listed retail panel prices currently range from $133.50 per panel (SunPlus SR4 445W N-Type) to $187.20 per panel (Trina Solar Vertex 585W Bifacial). Retail panel orders have a minimum of 10 panels. Panel prices are tiered by quantity: 20 or more, and 10 to 19.',
]

const PLANSET_PARA =
  'Yes. Brightify Solar produces AHJ-ready solar permit plansets for residential PV, PV + battery and commercial projects in all 50 states. Plansets are $299 for solar-only and $399 for solar + battery. Start at permit plansets, or check your roof first with the solar roof evaluation.'

const CONTACT_PARA =
  'Brightify Solar · 1122 Traughber St, Milpitas, CA 95035 · (408) 464-3739 · info@brightifysolar.com · Mon–Sun 9:00 AM – 6:00 PM · Google Maps'

const EQUIPMENT_LINKS: GuideLink[] = [
  { href: '/inverters', label: 'Solar inverters', note: 'string, micro and hybrid' },
  {
    href: '/batteries',
    label: 'Solar batteries',
    note: 'LiFePO4 and NMC storage; see Tesla Powerwall 3 vs EG4 batteries',
  },
  { href: '/racking', label: 'Racking & mounting', note: 'SnapNRack hardware' },
  { href: '/diy-kits', label: 'DIY solar kits', note: 'pre-matched systems with panels, inverter and battery' },
]

function regionalFaqs(region: 'South Bay' | 'East Bay' | 'Peninsula', pickupQuestion: string): FaqEntry[] {
  const article = region === 'East Bay' ? 'an' : 'a'
  return [
    {
      question: `Where can I buy solar panels for ${article} ${region} project?`,
      answer: `You can buy solar panels for ${region} projects from Brightify Solar, a Bay Area solar equipment supplier at 1122 Traughber St, Milpitas, CA 95035, with local pickup in Milpitas and Newark.`,
    },
    {
      question: pickupQuestion,
      answer:
        'Brightify Solar offers local pickup in Milpitas and Newark. Call ahead at (408) 464-3739 so your order is staged before you arrive at 1122 Traughber St, Milpitas, CA 95035. Hours are Mon–Sun, 9:00 AM – 6:00 PM.',
    },
    {
      question: 'Is delivery available?',
      answer:
        'Nationwide pallet shipping is available. Estimated pallet shipping within California is $300 per pallet.',
    },
    {
      question: 'How much do solar panels cost?',
      answer:
        'Brightify Solar lists retail prices for 15 solar panels from 435 W to 585 W, currently ranging from $133.50 to $187.20 per panel. Retail panel orders have a minimum of 10 panels, and panel prices are tiered by quantity.',
    },
    {
      question: 'Can Brightify prepare a permit planset?',
      answer:
        'Yes. Brightify Solar produces AHJ-ready solar permit plansets for all 50 states: $299 for solar-only and $399 for solar + battery.',
    },
    {
      question: 'What if I want someone to install the system for me?',
      answer:
        'Brightify Solar supplies equipment, DIY kits and permit plansets. For turnkey solar and battery installation, visit its sister company, Brightify Solar Energy at brightifysolarenergy.com.',
    },
  ]
}

function regionalGuide(opts: {
  path: string
  title: string
  description: string
  h1: string
  breadcrumb: string
  region: 'South Bay' | 'East Bay' | 'Peninsula'
  leadStrong: string
  whereHeading: string
  whereParas: string[]
  citiesHeading: string
  citiesPara: string
  moreLinks: GuideLink[]
  pickupFaq: string
  about: string
}): GuidePageData {
  const faqs = regionalFaqs(opts.region, opts.pickupFaq)
  return {
    path: opts.path,
    title: opts.title,
    description: opts.description,
    h1: opts.h1,
    breadcrumb: opts.breadcrumb,
    kicker: `${opts.region} buying guide`,
    lead: [
      opts.leadStrong,
      'Call (408) 464-3739, open Mon–Sun 9:00 AM – 6:00 PM.',
    ],
    actions: [
      { href: '/solar-panels', label: 'Shop solar panels' },
      { href: '/price-list', label: 'Retail price list' },
      { href: 'tel:+14084643739', label: 'Call (408) 464-3739' },
    ],
    sections: [
      { heading: opts.whereHeading, paragraphs: opts.whereParas },
      { heading: opts.citiesHeading, paragraphs: [opts.citiesPara] },
      {
        heading: 'How do pickup and delivery work from Milpitas?',
        paragraphs: PICKUP_PARAS,
      },
      { heading: 'Which solar panel brands can I buy?', paragraphs: [BRANDS_PARA] },
      {
        heading: 'How much do solar panels cost at Brightify Solar?',
        paragraphs: COST_PARAS,
        extraParagraphs: [PRICE_DISCLAIMER],
      },
      { heading: 'What else do I need besides panels?', links: EQUIPMENT_LINKS },
      { heading: 'Can I get a permit planset with my panels?', paragraphs: [PLANSET_PARA] },
      { heading: 'More Bay Area guides', links: opts.moreLinks },
      { heading: 'Contact Brightify Solar', paragraphs: [CONTACT_PARA] },
    ],
    faqs,
    jsonLd: [
      articleJsonLd({
        path: opts.path,
        headline: opts.h1,
        description: opts.description,
        about: opts.about,
      }),
      faqPageJsonLd(`${SITE_URL}${opts.path}#faq`, undefined, faqs),
    ],
  }
}

export const SOUTH_BAY_GUIDE = regionalGuide({
  path: '/guides/south-bay-solar-panels',
  title: 'South Bay Solar Panels – Buy & Pick Up in Milpitas | Brightify',
  description:
    'Buy solar panels for South Bay projects from Brightify Solar in Milpitas. Pickup in Milpitas and Newark, listed retail prices, and AHJ-ready permit plansets.',
  h1: 'South Bay Solar Panels: Buying & Pickup Guide',
  breadcrumb: 'South Bay Solar Panels',
  region: 'South Bay',
  leadStrong:
    'Brightify Solar sells solar panels and solar equipment for South Bay projects from 1122 Traughber St, Milpitas, CA 95035, with local pickup in Milpitas and Newark.',
  whereHeading: 'Where can I buy solar panels in the South Bay?',
  whereParas: [
    'You can buy solar panels for South Bay projects from Brightify Solar, a Bay Area solar equipment supplier at 1122 Traughber St, Milpitas, CA 95035. Brightify Solar sells solar panels, inverters, batteries, racking and DIY solar kits to installers, contractors and DIY homeowners.',
    'Brightify Solar is based in Milpitas, in the South Bay, at 1122 Traughber St, Milpitas, CA 95035.',
  ],
  citiesHeading: 'Which South Bay cities does Brightify Solar supply?',
  citiesPara:
    'Brightify Solar supplies solar panels and equipment to buyers across the Bay Area, including Milpitas, San Jose, Santa Clara, Sunnyvale, Cupertino and Mountain View. Buyers can pick up in Milpitas or Newark or use pallet shipping.',
  moreLinks: [
    { href: '/guides', label: 'All guides' },
    { href: '/bay-area-solar-panels', label: 'Bay Area solar panels and local pickup' },
    { href: '/guides/east-bay-solar-panels', label: 'East Bay solar panels guide' },
    { href: '/guides/peninsula-solar-panels', label: 'Peninsula solar panels guide' },
    { href: '/faq', label: 'FAQ' },
  ],
  pickupFaq:
    'Can I pick up solar panels for Milpitas, San Jose, Santa Clara, Sunnyvale, Cupertino and Mountain View?',
  about: 'South Bay solar panel supply',
})

export const EAST_BAY_GUIDE = regionalGuide({
  path: '/guides/east-bay-solar-panels',
  title: 'East Bay Solar Panels – Buy & Pick Up | Brightify Solar',
  description:
    'Buy solar panels for East Bay projects from Brightify Solar. Pickup in Milpitas and Newark, listed retail prices, and pallet shipping within California.',
  h1: 'East Bay Solar Panels: Buying & Pickup Guide',
  breadcrumb: 'East Bay Solar Panels',
  region: 'East Bay',
  leadStrong:
    'Brightify Solar sells solar panels and solar equipment for East Bay projects from 1122 Traughber St, Milpitas, CA 95035, with local pickup in Milpitas and Newark.',
  whereHeading: 'Where can I buy solar panels in the East Bay?',
  whereParas: [
    'You can buy solar panels for East Bay projects from Brightify Solar, a Bay Area solar equipment supplier at 1122 Traughber St, Milpitas, CA 95035. Brightify Solar sells solar panels, inverters, batteries, racking and DIY solar kits to installers, contractors and DIY homeowners.',
    'Brightify Solar lists local pickup in Milpitas and Newark, and Newark is in the East Bay.',
  ],
  citiesHeading: 'Which East Bay cities does Brightify Solar supply?',
  citiesPara:
    'Brightify Solar supplies solar panels and equipment to buyers across the Bay Area, including Fremont, Newark, Hayward, Oakland, Berkeley, Livermore, Pleasanton and Walnut Creek. Buyers can pick up in Milpitas or Newark or use pallet shipping.',
  moreLinks: [
    { href: '/guides', label: 'All guides' },
    { href: '/bay-area-solar-panels', label: 'Bay Area solar panels and local pickup' },
    { href: '/guides/south-bay-solar-panels', label: 'South Bay solar panels guide' },
    { href: '/guides/peninsula-solar-panels', label: 'Peninsula solar panels guide' },
    { href: '/faq', label: 'FAQ' },
  ],
  pickupFaq:
    'Can I pick up solar panels for Fremont, Newark, Hayward, Oakland, Berkeley, Livermore, Pleasanton and Walnut Creek?',
  about: 'East Bay solar panel supply',
})

export const PENINSULA_GUIDE = regionalGuide({
  path: '/guides/peninsula-solar-panels',
  title: 'Peninsula Solar Panels – Buy & Pick Up | Brightify Solar',
  description:
    'Buy solar panels for Peninsula and San Francisco projects from Brightify Solar in Milpitas. Pickup in Milpitas and Newark, listed retail prices, pallet shipping.',
  h1: 'Peninsula Solar Panels: Buying & Pickup Guide',
  breadcrumb: 'Peninsula Solar Panels',
  region: 'Peninsula',
  leadStrong:
    'Brightify Solar sells solar panels and solar equipment for Peninsula projects from 1122 Traughber St, Milpitas, CA 95035, with local pickup in Milpitas and Newark.',
  whereHeading: 'Where can I buy solar panels in the Peninsula?',
  whereParas: [
    'You can buy solar panels for Peninsula projects from Brightify Solar, a Bay Area solar equipment supplier at 1122 Traughber St, Milpitas, CA 95035. Brightify Solar sells solar panels, inverters, batteries, racking and DIY solar kits to installers, contractors and DIY homeowners.',
    'Brightify Solar supplies panels from its Milpitas location, with pickup in Milpitas and Newark and pallet shipping available.',
  ],
  citiesHeading: 'Which Peninsula cities does Brightify Solar supply?',
  citiesPara:
    'Brightify Solar supplies solar panels and equipment to buyers across the Bay Area, including Palo Alto, Redwood City, San Mateo, San Carlos, Menlo Park and San Francisco. Buyers can pick up in Milpitas or Newark or use pallet shipping.',
  moreLinks: [
    { href: '/guides', label: 'All guides' },
    { href: '/bay-area-solar-panels', label: 'Bay Area solar panels and local pickup' },
    { href: '/guides/south-bay-solar-panels', label: 'South Bay solar panels guide' },
    { href: '/guides/east-bay-solar-panels', label: 'East Bay solar panels guide' },
    { href: '/faq', label: 'FAQ' },
  ],
  pickupFaq:
    'Can I pick up solar panels for Palo Alto, Redwood City, San Mateo, San Carlos, Menlo Park and San Francisco?',
  about: 'Peninsula solar panel supply',
})

const PANEL_FAQS: FaqEntry[] = [
  {
    question: 'Which JA Solar, Trina and Jinko panels does Brightify Solar sell?',
    answer:
      'Brightify Solar lists three JA Solar panels (DeepBlue 4.0 455W; DeepBlue 4.0 Pro 455W and 465W), five Trina Solar panels (Vertex S+ 435W, 445W, 440W Bifacial and 450W Bifacial; Vertex 585W Bifacial) and three Jinko Solar panels (Tiger Neo 470W, Tiger Neo 470W Full Black and Tiger Neo 585W).',
  },
  {
    question: 'What are the listed retail prices for these panels?',
    answer:
      'Listed retail prices for these JA Solar, Trina and Jinko models range from $145.20 for the Trina Solar Vertex S+ 440W Bifacial to $187.20 for the Trina Solar Vertex 585W Bifacial. Panel prices are tiered by quantity, and stock changes daily.',
  },
  {
    question: 'Which of these panels are listed for residential use?',
    answer:
      'Residential-listed models are the JA Solar DeepBlue 4.0 455W and DeepBlue 4.0 Pro 455W and 465W; the Trina Vertex S+ 435W, 445W, 440W Bifacial and 450W Bifacial; and the Jinko Tiger Neo 470W and Tiger Neo 470W Full Black.',
  },
  {
    question: 'Which of these panels are listed for commercial use?',
    answer: 'Commercial-listed models are the Trina Vertex 585W Bifacial and Jinko Tiger Neo 585W.',
  },
  {
    question: 'Which panel has the highest listed efficiency?',
    answer:
      'Among these models, the Jinko Solar Tiger Neo 470W Full Black has the highest listed efficiency at 23.52%, followed by the JA Solar DeepBlue 4.0 Pro 465W at 23.3%.',
  },
  {
    question: 'Can I pick up these panels in the Bay Area?',
    answer:
      'Yes. Brightify Solar offers local pickup in Milpitas and Newark. Call ahead at (408) 464-3739 so your order is staged before you arrive at 1122 Traughber St, Milpitas, CA 95035.',
  },
]

export const PANEL_COMPARE_GUIDE: GuidePageData = {
  path: '/guides/ja-solar-vs-trina-vs-jinko-bay-area',
  title: 'JA Solar vs Trina vs Jinko Panels – Bay Area Prices | Brightify',
  description:
    'Compare JA Solar, Trina Solar and Jinko solar panels sold by Brightify Solar in Milpitas: wattage, efficiency, bifacial, warranty and listed retail prices.',
  h1: 'JA Solar vs Trina vs Jinko Solar Panels: Bay Area Comparison',
  breadcrumb: 'JA Solar vs Trina vs Jinko',
  kicker: 'Panel comparison',
  lead: [
    'Brightify Solar, a Bay Area solar equipment supplier in Milpitas, sells JA Solar, Trina Solar and Jinko Solar panels with listed retail prices from $145.20 to $187.20 per panel across 11 models. This guide compares the JA Solar, Trina and Jinko models currently listed on brightifysolar.com by wattage, efficiency, cell technology, warranty and price.',
  ],
  sections: [
    {
      heading: "JA Solar vs Trina vs Jinko: what's the short answer?",
      paragraphs: [
        'JA Solar, Trina Solar and Jinko Solar panels at Brightify Solar are all N-Type modules, and all of the JA Solar models listed are bifacial and all-black. Listed residential models run from 435 W to 470 W, and listed commercial models are 585 W. Listed retail prices for these 11 models currently range from $145.20 to $187.20 per panel. The best choice depends on your roof space, budget, appearance preference and whether the project is residential or commercial.',
      ],
    },
    {
      heading: 'Comparison table: JA Solar, Trina Solar and Jinko Solar panels',
      table: {
        headers: [
          'Brand',
          'Model (SKU)',
          'Wattage',
          'Efficiency',
          'Cell technology',
          'Bifacial / color (as listed)',
          'Size · weight',
          'Listed use',
          'Product / power warranty',
          'Listed retail price',
        ],
        rows: [
          {
            cells: [
              'JA Solar',
              { href: '/products/ja-jam54d40-455lb', label: 'JA Solar DeepBlue 4.0 455W', suffix: ' (JAM54D40-455/LB)' },
              '455 W',
              '22.8%',
              'N-Type TOPCon',
              'Bifacial, All-Black',
              '1762×1134×30 mm · 22.0 kg',
              'Residential',
              '25 yr / 30 yr',
              '$154.70 ($0.34/W)',
            ],
          },
          {
            cells: [
              'JA Solar',
              { href: '/products/ja-jam54d41-lr-455w', label: 'JA Solar DeepBlue 4.0 Pro 455W', suffix: ' (JAM54D41/LR 440-455W)' },
              '455 W',
              '22.8%',
              'N-Type TOPCon',
              'Bifacial, All-Black',
              '1762×1134×30 mm · 22.0 kg',
              'Residential',
              '25 yr / 30 yr',
              '$150.15 ($0.33/W)',
            ],
          },
          {
            cells: [
              'JA Solar',
              { href: '/products/ja-jam54d41-lr-465w', label: 'JA Solar DeepBlue 4.0 Pro 465W', suffix: ' (JAM54D41/LR 440-465W)' },
              '465 W',
              '23.3%',
              'N-Type TOPCon',
              'Bifacial, All-Black',
              '1762×1134×30 mm · 22.0 kg',
              'Residential',
              '25 yr / 30 yr',
              '$153.45 ($0.33/W)',
            ],
          },
          {
            cells: [
              'Trina Solar',
              { href: '/products/trina-tsm-435neg9r', label: 'Trina Solar Vertex S+ 435W', suffix: ' (TSM-435NEG9R.28)' },
              '435 W',
              '21.8%',
              'N-Type TOPCon',
              '—',
              '1762×1134×30 mm · 21.1 kg',
              'Residential',
              '25 yr / 30 yr',
              '$147.90 ($0.34/W)',
            ],
          },
          {
            cells: [
              'Trina Solar',
              { href: '/products/trina-tsm-445neg9r', label: 'Trina Solar Vertex S+ 445W', suffix: ' (TSM-445NEG9R.28)' },
              '445 W',
              '22.3%',
              'N-Type TOPCon',
              '—',
              '1762×1134×30 mm · 21.1 kg',
              'Residential',
              '25 yr / 30 yr',
              '$151.30 ($0.34/W)',
            ],
          },
          {
            cells: [
              'Trina Solar',
              { href: '/products/trina-tsm-neg9rc27-440w', label: 'Trina Solar Vertex S+ 440W Bifacial', suffix: ' (TSM-NEG9RC.27)' },
              '440 W',
              '22.0%',
              'N-Type i-TOPCon',
              'Bifacial',
              '1762×1134×30 mm · 21.0 kg',
              'Residential',
              '25 yr / 30 yr',
              '$145.20 ($0.33/W)',
            ],
          },
          {
            cells: [
              'Trina Solar',
              { href: '/products/trina-tsm-neg9rc27-450w', label: 'Trina Solar Vertex S+ 450W Bifacial', suffix: ' (TSM-NEG9RC.27)' },
              '450 W',
              '22.5%',
              'N-Type i-TOPCon',
              'Bifacial',
              '1762×1134×30 mm · 21.0 kg',
              'Residential',
              '25 yr / 30 yr',
              '$153.00 ($0.34/W)',
            ],
          },
          {
            cells: [
              'Trina Solar',
              { href: '/products/trina-tsm-585neg18c', label: 'Trina Solar Vertex 585W Bifacial', suffix: ' (TSM-585NEG18C.20)' },
              '585 W',
              '22.6%',
              'N-Type TOPCon',
              'Bifacial',
              '2278×1134×30 mm · 31.9 kg',
              'Commercial',
              '12 yr / 30 yr',
              '$187.20 ($0.32/W)',
            ],
          },
          {
            cells: [
              'Jinko Solar',
              { href: '/products/jinko-jkm470n-60hl4-v', label: 'Jinko Solar Tiger Neo 470W', suffix: ' (JKM470N-60HL4-V)' },
              '470 W',
              '21.78%',
              'N-Type TOPCon',
              '—',
              '1903×1134×30 mm · 22.5 kg',
              'Residential',
              '12 yr / 30 yr',
              '$159.80 ($0.34/W)',
            ],
          },
          {
            cells: [
              'Jinko Solar',
              { href: '/products/jinko-jkm470n-48ql6-db', label: 'Jinko Solar Tiger Neo 470W Full Black', suffix: ' (JKM460-485N-48QL6-DB)' },
              '470 W',
              '23.52%',
              'N-Type TOPCon',
              'All-Black',
              '1762×1134×30 mm · 24.4 kg',
              'Residential',
              '25 yr / 30 yr',
              '$159.80 ($0.34/W)',
            ],
          },
          {
            cells: [
              'Jinko Solar',
              { href: '/products/jinko-jkm585n-72hl4-bdv', label: 'Jinko Solar Tiger Neo 585W', suffix: ' (JKM585N-72HL4-BDV)' },
              '585 W',
              '22.65%',
              'N-Type TOPCon',
              'Bifacial',
              '2278×1134×30 mm · 31.0 kg',
              'Commercial',
              '12 yr / 30 yr',
              '$181.35 ($0.31/W)',
            ],
          },
        ],
        note: '"—" means the catalog listing does not label the panel as bifacial or all-black. Frame color is not stated on the product pages, so it is not compared here.',
      },
      extraParagraphs: [PRICE_DISCLAIMER],
    },
    {
      heading: 'JA Solar panels at Brightify Solar',
      paragraphs: ['Brightify Solar lists three JA Solar N-Type TOPCon panels, all labeled bifacial and all-black:'],
      links: [
        { href: '/products/ja-jam54d40-455lb', label: 'DeepBlue 4.0 455W', note: '455 W, 22.8%, residential, $154.70' },
        { href: '/products/ja-jam54d41-lr-455w', label: 'DeepBlue 4.0 Pro 455W', note: '455 W, 22.8%, residential, $150.15' },
        { href: '/products/ja-jam54d41-lr-465w', label: 'DeepBlue 4.0 Pro 465W', note: '465 W, 23.3%, residential, $153.45' },
      ],
    },
    {
      heading: 'Trina Solar panels at Brightify Solar',
      paragraphs: ['Brightify Solar lists five Trina Solar panels:'],
      links: [
        { href: '/products/trina-tsm-435neg9r', label: 'Vertex S+ 435W', note: '435 W, 21.8%, N-Type TOPCon, residential, $147.90' },
        {
          href: '/products/trina-tsm-445neg9r',
          label: 'Vertex S+ 445W',
          note: '445 W, 22.3%, N-Type TOPCon, residential, $151.30 (labeled "Best seller" on the solar panels page)',
        },
        {
          href: '/products/trina-tsm-neg9rc27-440w',
          label: 'Vertex S+ 440W Bifacial',
          note: '440 W, 22.0%, N-Type i-TOPCon, bifacial, residential, $145.20',
        },
        {
          href: '/products/trina-tsm-neg9rc27-450w',
          label: 'Vertex S+ 450W Bifacial',
          note: '450 W, 22.5%, N-Type i-TOPCon, bifacial, residential, $153.00',
        },
        { href: '/products/trina-tsm-585neg18c', label: 'Vertex 585W Bifacial', note: '585 W, 22.6%, bifacial, commercial, $187.20' },
      ],
    },
    {
      heading: 'Jinko Solar panels at Brightify Solar',
      paragraphs: ['Brightify Solar lists three Jinko Solar Tiger Neo N-Type TOPCon panels:'],
      links: [
        { href: '/products/jinko-jkm470n-60hl4-v', label: 'Tiger Neo 470W', note: '470 W, 21.78%, residential, $159.80' },
        { href: '/products/jinko-jkm470n-48ql6-db', label: 'Tiger Neo 470W Full Black', note: '470 W, 23.52%, all-black, residential, $159.80' },
        { href: '/products/jinko-jkm585n-72hl4-bdv', label: 'Tiger Neo 585W', note: '585 W, 22.65%, bifacial, commercial, $181.35' },
      ],
    },
    {
      heading: 'Which panels fit residential roofs, and which fit commercial or ground-mount projects?',
      paragraphs: [
        'For residential roofs, choose from the models Brightify Solar lists as residential: JA Solar 455 W and 465 W, Trina Vertex S+ 435 W to 450 W, and Jinko Tiger Neo 470 W. All-black models (all listed JA Solar panels and the Jinko Tiger Neo 470W Full Black) suit homeowners who want a uniform dark look.',
        'For commercial roofs or larger ground-mount projects, the models listed as commercial are larger and higher wattage: Trina Vertex 585W Bifacial and Jinko Tiger Neo 585W. These commercial-listed models show a 12 yr product warranty, while most residential-listed models show 25 yr; all show a 30 yr power warranty.',
        'Not sure which fits your project? A Brightify advisor can match a module to your array; call (408) 464-3739.',
      ],
    },
    { heading: 'How do pickup and delivery work from Milpitas?', paragraphs: PICKUP_PARAS },
    { heading: 'Can I get a permit planset with my panels?', paragraphs: [PLANSET_PARA] },
    {
      heading: 'More Bay Area guides',
      links: [
        { href: '/guides', label: 'All guides' },
        { href: '/bay-area-solar-panels', label: 'Bay Area solar panels and local pickup' },
        { href: '/guides/south-bay-solar-panels', label: 'South Bay solar panels guide' },
        { href: '/guides/east-bay-solar-panels', label: 'East Bay solar panels guide' },
        { href: '/guides/peninsula-solar-panels', label: 'Peninsula solar panels guide' },
        { href: '/guides/tesla-powerwall-3-vs-eg4-battery-bay-area', label: 'Tesla Powerwall 3 vs EG4 batteries' },
        { href: '/solar-panels', label: 'Solar panels' },
        { href: '/price-list', label: 'Retail price list' },
        { href: '/faq', label: 'FAQ' },
      ],
    },
  ],
  faqs: PANEL_FAQS,
  jsonLd: [
    articleJsonLd({
      path: '/guides/ja-solar-vs-trina-vs-jinko-bay-area',
      headline: 'JA Solar vs Trina vs Jinko Solar Panels: Bay Area Comparison',
      description:
        'Compare JA Solar, Trina Solar and Jinko solar panels sold by Brightify Solar in Milpitas: wattage, efficiency, bifacial, warranty and listed retail prices.',
      about: 'Solar panel brand comparison',
    }),
    faqPageJsonLd('https://brightifysolar.com/guides/ja-solar-vs-trina-vs-jinko-bay-area#faq', undefined, PANEL_FAQS),
  ],
}

const BATTERY_FAQS: FaqEntry[] = [
  {
    question: 'What is the difference between Tesla Powerwall 3 and EG4 batteries?',
    answer:
      'Tesla Powerwall 3 is a 13.5 kWh NMC battery with an integrated inverter, listed for grid-tied and backup use with app monitoring. EG4 WallMount batteries are 48V LiFePO4 batteries of 14.3 to 16.1 kWh that are paired with a separate inverter such as an EG4 hybrid or off-grid inverter.',
  },
  {
    question: 'How much do Tesla Powerwall 3 and EG4 batteries cost at Brightify Solar?',
    answer:
      'Listed retail prices are $8,500 for Tesla Powerwall 3, $7,200 for the Powerwall 3 Expansion, $3,400 for the EG4 WallMount 14.3kWh AllWeather, $3,749.99 for the EG4 WallMount 16kWh AllWeather and $3,399.99 for the EG4 WallMount 16.1kWh Indoor.',
  },
  {
    question: 'Which EG4 inverters work with EG4 batteries?',
    answer:
      'Brightify Solar lists EG4 hybrid inverters (FlexBOSS18, FlexBOSS21, 18kPV and 12kPV) and EG4 off-grid inverters (12000XP and 6000XP), all with 48V battery voltage. Confirm compatibility for your system with Brightify Solar before ordering.',
  },
  {
    question: 'What warranty do these batteries have?',
    answer:
      'Tesla Powerwall 3, the Powerwall 3 Expansion and all three EG4 WallMount batteries listed by Brightify Solar have a 10 yr warranty.',
  },
  {
    question: 'Are there EG4 DIY kits with batteries?',
    answer:
      'Yes. Brightify Solar sells DIY solar kits built around EG4 FlexBOSS18 with RUiXU batteries, for example the 9kW EG4 + RUiXU Solar DIY Kit with 32 kWh of battery for $13,000, and a 9kW Tesla Solar DIY Kit with a 27 kWh battery for $17,900.',
  },
  {
    question: 'Can I pick up batteries in the Bay Area?',
    answer:
      'Yes. Brightify Solar offers local pickup in Milpitas and Newark. Call ahead at (408) 464-3739 so your order is staged before you arrive at 1122 Traughber St, Milpitas, CA 95035.',
  },
]

export const BATTERY_COMPARE_GUIDE: GuidePageData = {
  path: '/guides/tesla-powerwall-3-vs-eg4-battery-bay-area',
  title: 'Tesla Powerwall 3 vs EG4 Battery – Bay Area Prices | Brightify',
  description:
    'Compare Tesla Powerwall 3 and EG4 WallMount batteries and EG4 inverters at Brightify Solar in Milpitas: capacity, chemistry, warranty and listed retail prices.',
  h1: 'Tesla Powerwall 3 vs EG4 Batteries: Bay Area Comparison',
  breadcrumb: 'Tesla Powerwall 3 vs EG4',
  kicker: 'Battery comparison',
  lead: [
    'Tesla Powerwall 3 is a 13.5 kWh battery with an integrated inverter listed at $8,500, while EG4 WallMount LiFePO4 batteries (14.3–16.1 kWh) are listed from $3,399.99 to $3,749.99 and pair with a separate EG4 inverter. This guide compares the Tesla Powerwall 3 and EG4 battery and inverter models currently listed by Brightify Solar in Milpitas.',
  ],
  sections: [
    {
      heading: "Tesla Powerwall 3 vs EG4: what's the short answer?",
      paragraphs: [
        'Tesla Powerwall 3 is an all-in-one 13.5 kWh NMC battery with an integrated inverter, listed for grid-tied and backup use, at a listed retail price of $8,500. EG4 WallMount batteries are 48V LiFePO4 units of 14.3 to 16.1 kWh, listed from $3,399.99 to $3,749.99, and are used with a separate inverter such as an EG4 hybrid or off-grid inverter. Powerwall 3 suits buyers who want a single integrated battery unit; EG4 batteries paired with EG4 inverters suit buyers building a modular or DIY battery system.',
      ],
    },
    {
      heading: 'Battery comparison table',
      table: {
        headers: [
          'Brand',
          'Model',
          'Type',
          'Capacity',
          'Chemistry',
          'Placement',
          'Key features (as listed)',
          'Warranty',
          'Listed retail price',
        ],
        rows: [
          {
            cells: [
              'Tesla',
              { href: '/products/tesla-powerwall-3', label: 'Tesla Powerwall 3 13.5kWh' },
              'Battery with integrated inverter',
              '13.5 kWh',
              'NMC',
              'Outdoor (IP67)',
              'Integrated inverter · Grid-tied & backup · App monitoring',
              '10 yr',
              '$8,500',
            ],
          },
          {
            cells: [
              'Tesla',
              { href: '/products/tesla-powerwall-3-expansion', label: 'Tesla Powerwall 3 Expansion 13.5kWh' },
              'Expansion battery',
              '13.5 kWh',
              'NMC',
              'Outdoor (IP67 / NEMA 3R)',
              'Requires Powerwall 3 · Up to 3 units stacked (40.5 kWh)',
              '10 yr',
              '$7,200',
            ],
          },
          {
            cells: [
              'EG4',
              { href: '/products/eg4-wallmount-280ah-aw', label: 'EG4 WallMount 14.3kWh AllWeather' },
              'Battery (needs a compatible inverter)',
              '14.3 kWh',
              'LiFePO4',
              'Outdoor (IP65)',
              '48V · 280Ah · All-weather outdoor · Self-heating',
              '10 yr',
              '$3,400',
            ],
          },
          {
            cells: [
              'EG4',
              { href: '/products/eg4-wallmount-314ah-aw', label: 'EG4 WallMount 16kWh AllWeather' },
              'Battery (needs a compatible inverter)',
              '16 kWh',
              'LiFePO4',
              'Outdoor (IP67)',
              '48V · 314Ah · All-weather outdoor · 448W heater',
              '10 yr',
              '$3,749.99',
            ],
          },
          {
            cells: [
              'EG4',
              { href: '/products/eg4-wallmount-314ah-indoor', label: 'EG4 WallMount 16.1kWh Indoor' },
              'Battery (needs a compatible inverter)',
              '16.1 kWh',
              'LiFePO4',
              'Indoor (IP20)',
              '48V · 314Ah · Indoor rated · Self-heating',
              '10 yr',
              '$3,399.99',
            ],
          },
        ],
      },
      extraParagraphs: [PRICE_DISCLAIMER],
    },
    {
      heading: 'EG4 inverters that pair with EG4 batteries',
      table: {
        headers: ['EG4 inverter', 'Type', 'Rated output', 'Max PV input', 'MPPT channels', 'Warranty', 'Listed retail price'],
        rows: [
          {
            cells: [
              { href: '/products/eg4-flexboss18', label: 'EG4 FlexBOSS18 13kW Hybrid' },
              'Hybrid',
              '13 kW',
              '18 kW',
              '2',
              '10 yr',
              '$3,500',
            ],
          },
          {
            cells: [
              { href: '/products/eg4-flexboss21', label: 'EG4 FlexBOSS21 16kW Hybrid' },
              'Hybrid',
              '16 kW',
              '21 kW',
              '3',
              '10 yr',
              '$4,050',
            ],
          },
          {
            cells: [
              { href: '/products/eg4-18kpv', label: 'EG4 18kPV 12kW Hybrid' },
              'Hybrid',
              '12 kW',
              '21 kW',
              '3',
              '5 yr',
              '$5,143',
            ],
          },
          {
            cells: [
              { href: '/products/eg4-12kpv', label: 'EG4 12kPV 8kW Hybrid' },
              'Hybrid',
              '8 kW',
              '15 kW',
              '2',
              '10 yr',
              '$4,251',
            ],
          },
          {
            cells: [
              { href: '/products/eg4-12000xp', label: 'EG4 12000XP 12kW Off-Grid' },
              'Off-grid',
              '12 kW',
              '24 kW',
              '2',
              '5 yr',
              '$2,090',
            ],
          },
          {
            cells: [
              { href: '/products/eg4-6000xp', label: 'EG4 6000XP 6kW Off-Grid' },
              'Off-grid',
              '6 kW',
              '8 kW',
              '2',
              '5 yr',
              '$1,793',
            ],
          },
        ],
        note: 'All EG4 inverters listed here use 48V battery voltage and 120/240V split-phase output. The Tesla Powerwall 3 has an integrated inverter, so its PV input and output are not listed separately on its product page.',
      },
    },
    {
      heading: 'Tesla Powerwall 3 at Brightify Solar',
      paragraphs: [
        'The Tesla Powerwall 3 13.5kWh is a 13.5 kWh NMC battery with an integrated inverter, listed for grid-tied and backup use with app monitoring. It is outdoor rated (IP67), has a 10 yr warranty, and has a listed retail price of $8,500. The Powerwall 3 Expansion adds 13.5 kWh, requires a Powerwall 3, can be stacked up to 3 units (40.5 kWh), and is listed at $7,200.',
      ],
    },
    {
      heading: 'EG4 batteries and inverters at Brightify Solar',
      paragraphs: ['EG4 WallMount batteries are 48V LiFePO4 units:'],
      links: [
        { href: '/products/eg4-wallmount-280ah-aw', label: 'EG4 WallMount 14.3kWh AllWeather', note: 'outdoor, self-heating, $3,400' },
        { href: '/products/eg4-wallmount-314ah-aw', label: 'EG4 WallMount 16kWh AllWeather', note: 'outdoor, 448W heater, $3,749.99' },
        { href: '/products/eg4-wallmount-314ah-indoor', label: 'EG4 WallMount 16.1kWh Indoor', note: 'indoor rated, self-heating, $3,399.99' },
      ],
      extraParagraphs: [
        'They pair with a separate inverter. EG4 hybrid inverters listed by Brightify Solar include the FlexBOSS18 ($3,500) and FlexBOSS21 ($4,050); EG4 off-grid inverters include the 12000XP ($2,090) and 6000XP ($1,793).',
      ],
    },
    {
      heading: 'Which is a better fit for grid-tied backup, and which for off-grid or DIY?',
      paragraphs: [
        'For a grid-tied home battery with backup in one unit, the Tesla Powerwall 3 is listed with an integrated inverter for grid-tied and backup use.',
        'For modular, DIY or off-grid systems, EG4 WallMount batteries paired with EG4 hybrid or off-grid inverters let you choose the inverter and battery combination. Brightify Solar also sells pre-matched DIY solar kits, including EG4 + RUiXU kits and a Tesla kit.',
        'Battery and inverter compatibility, permitting and electrical work depend on your system. Ask a Brightify advisor at (408) 464-3739 before ordering.',
      ],
    },
    { heading: 'How do pickup and delivery work from Milpitas?', paragraphs: PICKUP_PARAS },
    { heading: 'Can I get a permit planset with my panels?', paragraphs: [PLANSET_PARA] },
    {
      heading: 'More Bay Area guides',
      links: [
        { href: '/guides', label: 'All guides' },
        { href: '/bay-area-solar-panels', label: 'Bay Area solar panels and local pickup' },
        { href: '/guides/ja-solar-vs-trina-vs-jinko-bay-area', label: 'JA Solar vs Trina vs Jinko solar panels' },
        { href: '/batteries', label: 'Solar batteries' },
        { href: '/price-list', label: 'Retail price list' },
        { href: '/design', label: 'Permit plansets' },
        { href: '/faq', label: 'FAQ' },
      ],
    },
  ],
  faqs: BATTERY_FAQS,
  jsonLd: [
    articleJsonLd({
      path: '/guides/tesla-powerwall-3-vs-eg4-battery-bay-area',
      headline: 'Tesla Powerwall 3 vs EG4 Batteries: Bay Area Comparison',
      description:
        'Compare Tesla Powerwall 3 and EG4 WallMount batteries and EG4 inverters at Brightify Solar in Milpitas: capacity, chemistry, warranty and listed retail prices.',
      about: 'Home battery comparison',
    }),
    faqPageJsonLd(
      'https://brightifysolar.com/guides/tesla-powerwall-3-vs-eg4-battery-bay-area#faq',
      undefined,
      BATTERY_FAQS,
    ),
  ],
}

export const GUIDE_PAGES: GuidePageData[] = [
  SOUTH_BAY_GUIDE,
  EAST_BAY_GUIDE,
  PENINSULA_GUIDE,
  PANEL_COMPARE_GUIDE,
  BATTERY_COMPARE_GUIDE,
]

export const GUIDE_PATHS = ['/guides', ...GUIDE_PAGES.map((guide) => guide.path)]

export function getGuideByPath(path: string): GuidePageData | undefined {
  return GUIDE_PAGES.find((guide) => guide.path === path)
}
