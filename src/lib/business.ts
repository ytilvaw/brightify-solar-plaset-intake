export const SITE_URL = 'https://brightifysolar.com'
export const OG_IMAGE = `${SITE_URL}/brightify-og.jpg`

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
} as const

export const LOCAL_BUSINESS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS.name,
  url: BUSINESS.url,
  logo: `${SITE_URL}/brightify-logo.png`,
  image: OG_IMAGE,
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.addressLocality,
    addressRegion: BUSINESS.addressRegion,
    postalCode: BUSINESS.postalCode,
    addressCountry: BUSINESS.addressCountry,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: BUSINESS.hoursOpens,
    closes: BUSINESS.hoursCloses,
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Bay Area' },
    { '@type': 'Country', name: 'United States' },
  ],
  priceRange: '$$',
}

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BUSINESS.name,
  url: BUSINESS.url,
  logo: `${SITE_URL}/brightify-logo.png`,
  description:
    'Solar panels, inverters, batteries, racking, DIY kits and permit plansets for all 50 states.',
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.addressLocality,
    addressRegion: BUSINESS.addressRegion,
    postalCode: BUSINESS.postalCode,
    addressCountry: BUSINESS.addressCountry,
  },
}
