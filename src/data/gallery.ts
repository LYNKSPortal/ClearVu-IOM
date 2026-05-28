export interface GalleryItem {
  id: string
  title: string
  category: string
  image: string
  location?: string
  description?: string
}

export const galleryCategories = [
  'All',
  'TV Installs',
  'Starlink',
  'Aerial & Satellite',
  'Wi-Fi & Networking',
  'Home Cinema',
  'Smart Home',
  'CCTV',
  'Commercial',
]

export const galleryItems: GalleryItem[] = [
  {
    id: '1',
    title: 'Premium TV Wall Mount Installation',
    category: 'TV Installs',
    image: 'https://picsum.photos/seed/tv-wall-mount/800/600',
    location: 'Douglas, Isle of Man',
    description: 'Clean wall mount with hidden cabling',
  },
  {
    id: '2',
    title: 'Starlink Dish Installation',
    category: 'Starlink',
    image: 'https://picsum.photos/seed/starlink-dish/800/900',
    location: 'Ramsey, Isle of Man',
    description: 'Professional Starlink installation for rural property',
  },
  {
    id: '3',
    title: 'Satellite Dish Installation',
    category: 'Aerial & Satellite',
    image: 'https://picsum.photos/seed/satellite-dish/800/700',
    location: 'Peel, Isle of Man',
  },
  {
    id: '4',
    title: 'Home Cinema Installation',
    category: 'Home Cinema',
    image: 'https://picsum.photos/seed/home-cinema/800/600',
    location: 'Onchan, Isle of Man',
    description: 'Full home cinema with Dolby Atmos sound',
  },
  {
    id: '5',
    title: 'Whole-Home Wi-Fi System',
    category: 'Wi-Fi & Networking',
    image: 'https://picsum.photos/seed/wifi-network/800/700',
    location: 'Douglas, Isle of Man',
  },
  {
    id: '6',
    title: 'Commercial CCTV System',
    category: 'CCTV',
    image: 'https://picsum.photos/seed/cctv-commercial/800/600',
    location: 'Douglas Business Park',
    description: '8-camera commercial security system',
  },
  {
    id: '7',
    title: 'Smart Home Control System',
    category: 'Smart Home',
    image: 'https://picsum.photos/seed/smart-home-control/800/800',
    location: 'Ramsey, Isle of Man',
  },
  {
    id: '8',
    title: 'Commercial AV Installation',
    category: 'Commercial',
    image: 'https://picsum.photos/seed/commercial-av/800/600',
    location: 'Isle of Man Office',
    description: 'Conference room AV setup',
  },
  {
    id: '9',
    title: 'Starlink Rural Property',
    category: 'Starlink',
    image: 'https://picsum.photos/seed/starlink-rural/800/600',
    location: 'Andreas, Isle of Man',
    description: 'Starlink bringing fast broadband to remote farmhouse',
  },
  {
    id: '10',
    title: 'Outdoor Aerial Installation',
    category: 'Aerial & Satellite',
    image: 'https://picsum.photos/seed/aerial-outdoor/800/700',
    location: 'Port Erin, Isle of Man',
  },
  {
    id: '11',
    title: 'Sonos Multi-Room Audio',
    category: 'TV Installs',
    image: 'https://picsum.photos/seed/sonos-audio/800/600',
    location: 'Castletown, Isle of Man',
    description: 'Whole-home Sonos audio installation',
  },
  {
    id: '12',
    title: 'Network Rack Installation',
    category: 'Wi-Fi & Networking',
    image: 'https://picsum.photos/seed/network-rack/800/700',
    location: 'Commercial premises, IoM',
    description: 'Structured cabling and rack system',
  },
  {
    id: '13',
    title: 'Home Security Cameras',
    category: 'CCTV',
    image: 'https://picsum.photos/seed/home-security/800/600',
    location: 'Douglas, Isle of Man',
  },
  {
    id: '14',
    title: 'Outdoor TV Installation',
    category: 'TV Installs',
    image: 'https://picsum.photos/seed/outdoor-tv/800/800',
    location: 'Ramsey, Isle of Man',
    description: 'Weatherproof outdoor TV setup',
  },
  {
    id: '15',
    title: 'Digital Signage Display',
    category: 'Commercial',
    image: 'https://picsum.photos/seed/digital-signage/800/600',
    location: 'Isle of Man retail',
    description: 'Commercial digital display installation',
  },
]
