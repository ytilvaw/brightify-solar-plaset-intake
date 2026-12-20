export const SITE_URL = 'https://brightifysolar.com'
export const OG_IMAGE = `${SITE_URL}/brightify-og.jpg`
export const ENERGY_SITE_URL = 'https://brightifysolarenergy.com'
export const INSTAGRAM_URL = 'https://www.instagram.com/brightifysolar'
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Brightify+Solar+1122+Traughber+St+Milpitas+CA+95035'

export const BUSINESS = {
  name: 'Brightify Solar',
  legalName: 'Brightify Solar, LLC',
  url: SITE_URL,
  email: 'info@brightifysolar.com',
  phoneDisplay: '(408) 464-3739',
  phoneTel: '+14084643739',
  phoneE164: '+14084643739',
  streetAddress: '1122 Traughber St',
  addressLocality: 'Milpitas',
  addressRegion: 'CA',
  postalCode: '95035',
  addressCountry: 'US',
  addressLine: '1122 Traughber St, Milpitas, CA 95035',
  hoursDisplay: 'Mon–Sun 9:00 AM – 6:00 PM',
  hoursOpens: '09:00',
  hoursCloses: '18:00',
  pickup: 'Local pickup in Milpitas and Newark (Bay Area)',
  shipping: 'Nationwide pallet shipping',
  fulfillment: 'Local pickup in Milpitas / Newark (Bay Area) and nationwide pallet shipping.',
  instagram: INSTAGRAM_URL,
  energySite: ENERGY_SITE_URL,
} as const

const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: BUSINESS.streetAddress,
  addressLocality: BUSINESS.addressLocality,
  addressRegion: BUSINESS.addressRegion,
  postalCode: BUSINESS.postalCode,
  addressCountry: BUSINESS.addressCountry,
} as const

const SAME_AS = [ENERGY_SITE_URL, INSTAGRAM_URL] as const

export const SITE_GRAPH_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://brightifysolar.com/#organization',
      name: 'Brightify Solar',
      legalName: 'Brightify Solar, LLC',
      url: 'https://brightifysolar.com/',
      logo: 'https://brightifysolar.com/brightify-logo.png',
      image: 'https://brightifysolar.com/brightify-og.jpg',
      description:
        'Bay Area solar equipment supplier in Milpitas, CA, selling solar panels, inverters, batteries, racking and DIY solar kits, with local pickup in Milpitas and Newark and nationwide pallet shipping, plus AHJ-ready permit plansets for all 50 states.',
      telephone: '+14084643739',
      email: 'info@brightifysolar.com',
      address: POSTAL_ADDRESS,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+14084643739',
        email: 'info@brightifysolar.com',
        contactType: 'sales',
        areaServed: 'US',
        availableLanguage: 'English',
      },
      sameAs: [...SAME_AS],
    },
    {
      '@type': ['Store', 'LocalBusiness'],
      '@id': 'https://brightifysolar.com/#store',
      name: 'Brightify Solar',
      url: 'https://brightifysolar.com/',
      logo: 'https://brightifysolar.com/brightify-logo.png',
      image: 'https://brightifysolar.com/brightify-og.jpg',
      description:
        'Solar panels, inverters, batteries, racking and DIY solar kits for installers and DIY homeowners, with Bay Area pickup in Milpitas and Newark and nationwide pallet shipping.',
      telephone: '+14084643739',
      email: 'info@brightifysolar.com',
      parentOrganization: { '@id': 'https://brightifysolar.com/#organization' },
      address: POSTAL_ADDRESS,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 37.4449538,
        longitude: -121.8894789,
      },
      hasMap: MAPS_URL,
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '18:00',
      },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'San Francisco Bay Area' },
        { '@type': 'AdministrativeArea', name: 'Santa Clara County' },
        { '@type': 'AdministrativeArea', name: 'Alameda County' },
        { '@type': 'AdministrativeArea', name: 'San Mateo County' },
        { '@type': 'AdministrativeArea', name: 'Contra Costa County' },
        { '@type': 'City', name: 'Milpitas' },
        { '@type': 'City', name: 'Newark' },
        { '@type': 'City', name: 'San Jose' },
        { '@type': 'City', name: 'Santa Clara' },
        { '@type': 'City', name: 'Sunnyvale' },
        { '@type': 'City', name: 'Fremont' },
        { '@type': 'City', name: 'Cupertino' },
        { '@type': 'City', name: 'Mountain View' },
        { '@type': 'City', name: 'Palo Alto' },
        { '@type': 'City', name: 'Oakland' },
        { '@type': 'City', name: 'Hayward' },
        { '@type': 'City', name: 'Livermore' },
        { '@type': 'City', name: 'Pleasanton' },
        { '@type': 'City', name: 'Walnut Creek' },
        { '@type': 'City', name: 'San Francisco' },
        { '@type': 'Country', name: 'United States' },
      ],
      knowsAbout: [
        'Solar panels',
        'Solar inverters',
        'Solar batteries',
        'Solar racking and mounting',
        'DIY solar kits',
        'Solar permit plansets',
      ],
      priceRange: '$$',
      sameAs: [...SAME_AS],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://brightifysolar.com/#website',
      url: 'https://brightifysolar.com/',
      name: 'Brightify Solar',
      publisher: { '@id': 'https://brightifysolar.com/#organization' },
      inLanguage: 'en-US',
    },
  ],
}

export const ORGANIZATION_JSON_LD = SITE_GRAPH_JSON_LD
export const LOCAL_BUSINESS_JSON_LD = SITE_GRAPH_JSON_LD
