export interface Service {
  id: string
  title: string
  shortTitle: string
  description: string
  features: string[]
  icon: string
  href: string
  category: 'Residential' | 'Commercial' | 'Both'
  featured?: boolean
}

export const services: Service[] = [
  {
    id: 'tv-av',
    title: 'TV & AV Supply & Installation',
    shortTitle: 'TV & AV Installations',
    description:
      'Elevate your viewing experience with CleerVu\'s expert TV and AV installation services. From TV wall mounting and home cinema systems to immersive gaming setups, we create tailored audio visual solutions with crisp visuals, immersive sound, and clean professional installations.',
    features: [
      'TV wall mounting',
      'Hidden cabling',
      'Home cinema',
      'Gaming setups',
      'Sonos audio',
      'Samsung TV installation',
      'Custom AV design',
    ],
    icon: 'Monitor',
    href: '/services/tv-av',
    category: 'Both',
    featured: true,
  },
  {
    id: 'smart-home',
    title: 'Smart Home Equipment Supply & Installation',
    shortTitle: 'Smart Home Solutions',
    description:
      'Transform your home or workplace into a smarter, more efficient environment with CleerVu\'s smart home solutions. Control lighting, entertainment, connectivity, security, and more with seamless technology designed around your lifestyle.',
    features: [
      'Smart control systems',
      'Lighting control',
      'Connected entertainment',
      'Smart security',
      'Home automation',
      'Professional setup',
    ],
    icon: 'Home',
    href: '/services/smart-home',
    category: 'Both',
  },
  {
    id: 'aerial-satellite',
    title: 'Expert Aerial & Satellite Installation',
    shortTitle: 'Aerial & Satellite',
    description:
      'Enjoy crystal-clear reception and access to a wide range of channels with CleerVu\'s professional aerial and satellite installation services. Suitable for homes and businesses alike, our experienced engineers ensure optimal signal strength and reliable performance.',
    features: [
      'Aerial installation',
      'Satellite installation',
      'Signal troubleshooting',
      'Dish relocation',
      'Repairs',
      'Upgrades',
    ],
    icon: 'Satellite',
    href: '/services/aerial-satellite',
    category: 'Both',
  },
  {
    id: 'wifi-networking',
    title: 'Reliable Wi-Fi & Internet Solutions',
    shortTitle: 'Wi-Fi & Networking',
    description:
      'Say goodbye to dropped connections and unreliable coverage. Whether for your home, office, or remote property, our Wi-Fi and networking solutions are designed to deliver strong, dependable connectivity wherever you need it.',
    features: [
      'Wi-Fi installation',
      'Network optimisation',
      'Whole-home coverage',
      'Business networking',
      'Remote property solutions',
      'Internet troubleshooting',
    ],
    icon: 'Wifi',
    href: '/services/wifi-networking',
    category: 'Both',
  },
  {
    id: 'starlink',
    title: 'Professional Starlink Installation',
    shortTitle: 'Starlink Installation',
    description:
      'Fast, reliable internet where traditional broadband struggles. CleerVu supplies and installs Starlink systems across the Isle of Man for homes, businesses, and remote properties.',
    features: [
      'Starlink kit installation',
      'Account setup support',
      'Mounting',
      'Cable management',
      'Wi-Fi optimisation',
      'Ongoing support',
    ],
    icon: 'Globe',
    href: '/services/starlink',
    category: 'Both',
    featured: true,
  },
  {
    id: 'cctv',
    title: 'CCTV & Security Installations',
    shortTitle: 'CCTV & Security',
    description:
      'Protect your property with professionally installed CCTV and security solutions for homes and businesses across the Isle of Man.',
    features: [
      'CCTV installation',
      'Security cameras',
      'Remote viewing setup',
      'Commercial CCTV',
      'Home security',
      'Maintenance and support',
    ],
    icon: 'Camera',
    href: '/services/cctv',
    category: 'Both',
  },
  {
    id: 'commercial',
    title: 'Government, Commercial & Communal Suppliers',
    shortTitle: 'Commercial & Government',
    description:
      'CleerVu proudly supports government, commercial, and community projects across the Isle of Man. We deliver trusted digital and AV solutions backed by professional installation, reliable service, and decades of experience.',
    features: [
      'Commercial AV',
      'Communal systems',
      'Government projects',
      'Digital displays',
      'Networking',
      'Maintenance',
    ],
    icon: 'Building2',
    href: '/services/commercial',
    category: 'Commercial',
  },
  {
    id: 'media-servers',
    title: 'Media Server Racks for Home & Business',
    shortTitle: 'Media Servers & Racks',
    description:
      'Keep your technology organised, secure, and accessible with CleerVu\'s media server and rack solutions. Designed for residential and commercial environments, our systems help streamline storage, networking, and AV infrastructure.',
    features: [
      'Server racks',
      'Media storage',
      'Structured cabling',
      'Network organisation',
      'AV equipment racks',
      'Home and business setups',
    ],
    icon: 'Server',
    href: '/services/media-servers',
    category: 'Both',
  },
  {
    id: 'digital-displays',
    title: 'Corporate & Community Display Solutions',
    shortTitle: 'Digital Displays & Events',
    description:
      'Make an impact with professional digital display solutions from CleerVu. From corporate events and public spaces to community venues, we help you engage audiences with high-quality visual experiences that leave a lasting impression.',
    features: [
      'Event displays',
      'Corporate AV',
      'Community screens',
      'Presentation systems',
      'Digital signage',
      'Audio visual support',
    ],
    icon: 'LayoutDashboard',
    href: '/services/commercial',
    category: 'Commercial',
  },
  {
    id: 'technical-support',
    title: 'All the Support You Need, When You Need It',
    shortTitle: 'Technical Support',
    description:
      'Complete peace of mind from a team you can rely on. Whether you need troubleshooting, upgrades, maintenance, or ongoing assistance, CleerVu support is only a phone call away.',
    features: [
      'Troubleshooting',
      'Maintenance',
      'Upgrades',
      'Repairs',
      'Advice',
      'Ongoing support',
    ],
    icon: 'Headphones',
    href: '/contact',
    category: 'Both',
  },
]
