export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'CleerVu',
  url: 'https://www.cleervu.com',
  telephone: '+441624623979',
  email: 'hello@cleervu.com',
  logo: 'https://www.cleervu.com/logo.png',
  image: 'https://www.cleervu.com/og-image.jpg',
  description:
    'CleerVu is an Isle of Man company providing qualified engineering services for aerials, satellite systems, Wi-Fi, Starlink internet, audio visual installations, home cinema, smart home technology, CCTV, media server racks, commercial AV, government and communal installations, and technical support.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Unit B4 Eden Business Park',
    addressLocality: 'Isle of Man',
    postalCode: 'IM4 2AY',
    addressCountry: 'IM',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '54.2361',
    longitude: '-4.5481',
  },
  areaServed: {
    '@type': 'Place',
    name: 'Isle of Man',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Technology Installation Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'TV & AV Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Starlink Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Aerial & Satellite Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wi-Fi & Networking' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Smart Home Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CCTV Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Home Cinema Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial AV' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Media Server Racks' } },
    ],
  },
  sameAs: ['https://www.facebook.com/CleerVu'],
  foundingDate: '1975',
  numberOfEmployees: {
    '@type': 'QuantitativeValue',
    value: '5',
  },
}
