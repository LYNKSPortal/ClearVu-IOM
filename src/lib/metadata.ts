import type { Metadata } from 'next'

const baseUrl = 'https://www.cleervu.com'

export const defaultMetadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'CleerVu | AV, Satellite, Starlink & Smart Technology Specialists Isle of Man',
    template: '%s | CleerVu',
  },
  description:
    'CleerVu provides professional TV, AV, Starlink, Wi-Fi, satellite, smart home, CCTV, and commercial technology installations across the Isle of Man. Over 50 years of trusted experience.',
  keywords: [
    'CleerVu',
    'Isle of Man AV',
    'Starlink installation Isle of Man',
    'TV installation Isle of Man',
    'satellite installation Isle of Man',
    'Wi-Fi installation Isle of Man',
    'smart home Isle of Man',
    'CCTV Isle of Man',
    'home cinema Isle of Man',
    'aerial installation Isle of Man',
    'commercial AV Isle of Man',
  ],
  authors: [{ name: 'CleerVu' }],
  creator: 'CleerVu',
  publisher: 'CleerVu',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: baseUrl,
    siteName: 'CleerVu',
    title: 'CleerVu | AV, Satellite, Starlink & Smart Technology Specialists Isle of Man',
    description:
      'CleerVu provides professional TV, AV, Starlink, Wi-Fi, satellite, smart home, CCTV, and commercial technology installations across the Isle of Man.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CleerVu - Isle of Man AV & Technology Specialists',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CleerVu | AV, Satellite, Starlink & Smart Technology Specialists Isle of Man',
    description:
      'Professional TV, AV, Starlink, Wi-Fi, satellite, smart home, CCTV, and commercial technology installations across the Isle of Man.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export function createPageMetadata(
  title: string,
  description: string,
  path: string = ''
): Metadata {
  return {
    ...defaultMetadata,
    title,
    description,
    openGraph: {
      ...(defaultMetadata.openGraph as object),
      title: `${title} | CleerVu`,
      description,
      url: `${baseUrl}${path}`,
    },
    twitter: {
      ...(defaultMetadata.twitter as object),
      title: `${title} | CleerVu`,
      description,
    },
  }
}
