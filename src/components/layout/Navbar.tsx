'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  Monitor,
  Home,
  Satellite,
  Wifi,
  Globe,
  Camera,
  Building2,
  Server,
  Headphones,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const serviceLinks = [
  { label: 'TV & AV Installations', href: '/services/tv-av', icon: Monitor, desc: 'Wall mounting, home cinema, AV design' },
  { label: 'Smart Home', href: '/services/smart-home', icon: Home, desc: 'Lighting, automation, entertainment' },
  { label: 'Aerial & Satellite', href: '/services/aerial-satellite', icon: Satellite, desc: 'Aerials, dishes, signal upgrades' },
  { label: 'Wi-Fi & Networking', href: '/services/wifi-networking', icon: Wifi, desc: 'Whole-home & business Wi-Fi' },
  { label: 'Starlink Installation', href: '/services/starlink', icon: Globe, desc: 'Fast internet for any location' },
  { label: 'CCTV & Security', href: '/services/cctv', icon: Camera, desc: 'Home & commercial security' },
  { label: 'Commercial & Government', href: '/services/commercial', icon: Building2, desc: 'AV, displays, infrastructure' },
  { label: 'Media Servers & Racks', href: '/services/media-servers', icon: Server, desc: 'Structured cabling & racks' },
  { label: 'Technical Support', href: '/contact', icon: Headphones, desc: 'Troubleshooting & maintenance' },
]

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled || mobileOpen
            ? 'bg-white shadow-sm border-b border-border'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center flex-shrink-0"
              aria-label="CleerVu - Home"
            >
              <Image
                src={isScrolled || mobileOpen ? '/images/blue-version.png' : '/images/white-version.png'}
                alt="CleerVu"
                width={150}
                height={30}
                className="h-8 w-auto"
                priority
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div
                    key={link.href}
                    className="relative"
                    ref={dropdownRef}
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      className={cn(
                        'flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200',
                        isActive(link.href)
                          ? 'text-primary bg-primary/10'
                          : isScrolled
                          ? 'text-gray-700 hover:text-primary hover:bg-primary/5'
                          : 'text-white/90 hover:text-white hover:bg-white/10'
                      )}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          'w-3.5 h-3.5 transition-transform duration-200',
                          servicesOpen && 'rotate-180'
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.97 }}
                          transition={{ duration: 0.18 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[580px] bg-white rounded-2xl shadow-2xl border border-border overflow-hidden"
                        >
                          <div className="p-2 grid grid-cols-3 gap-1">
                            {serviceLinks.map((service) => (
                              <Link
                                key={service.href}
                                href={service.href}
                                className="flex items-start gap-3 p-3 rounded-xl hover:bg-light transition-colors group"
                              >
                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                                  <service.icon className="w-4 h-4 text-primary" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors leading-tight">
                                    {service.label}
                                  </div>
                                  <div className="text-xs text-muted mt-0.5 leading-snug">{service.desc}</div>
                                </div>
                              </Link>
                            ))}
                          </div>
                          <div className="border-t border-border p-3 bg-light">
                            <Link
                              href="/services"
                              className="flex items-center justify-between text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                            >
                              <span>View all services</span>
                              <ChevronRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200',
                      isActive(link.href)
                        ? 'text-primary bg-primary/10'
                        : isScrolled
                        ? 'text-gray-700 hover:text-primary hover:bg-primary/5'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    )}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+441624623979"
                className={cn(
                  'flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200',
                  isScrolled ? 'text-gray-700 hover:text-primary' : 'text-white/90 hover:text-white'
                )}
              >
                <Phone className="w-3.5 h-3.5" />
                (01624) 623979
              </a>
              <Link
                href="/contact"
                className="btn-primary text-sm px-5 py-2.5"
              >
                Book a Visit
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                'lg:hidden p-2 rounded-lg transition-colors',
                isScrolled || mobileOpen
                  ? 'text-gray-700 hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              )}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute inset-0 overflow-y-auto pt-20 pb-8 px-4"
            >
              <nav className="space-y-1" aria-label="Mobile navigation">
                {navLinks.map((link) =>
                  link.hasDropdown ? (
                    <div key={link.href}>
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-base font-semibold text-gray-900 hover:bg-light transition-colors"
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 text-muted transition-transform duration-200',
                            mobileServicesOpen && 'rotate-180'
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-4 pb-2 space-y-1">
                              {serviceLinks.map((service) => (
                                <Link
                                  key={service.href}
                                  href={service.href}
                                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors"
                                >
                                  <service.icon className="w-4 h-4 text-primary flex-shrink-0" />
                                  {service.label}
                                </Link>
                              ))}
                              <Link
                                href="/services"
                                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-primary"
                              >
                                View all services
                                <ChevronRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        'flex px-4 py-3 rounded-xl text-base font-semibold transition-colors',
                        isActive(link.href)
                          ? 'text-primary bg-primary/5'
                          : 'text-gray-900 hover:bg-light'
                      )}
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </nav>

              {/* Mobile CTA */}
              <div className="mt-6 pt-6 border-t border-border space-y-3">
                <a
                  href="tel:+441624623979"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-border text-gray-900 font-semibold hover:bg-light transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  (01624) 623979
                </a>
                <Link
                  href="/contact"
                  className="btn-primary w-full justify-center py-3.5"
                >
                  Book a Visit
                </Link>
              </div>

              {/* Mobile contact info */}
              <div className="mt-6 text-center">
                <p className="text-sm text-muted">
                  <a href="mailto:hello@cleervu.com" className="hover:text-primary transition-colors">
                    hello@cleervu.com
                  </a>
                </p>
                <p className="text-xs text-muted mt-1">Unit B4 Eden Business Park, Isle of Man</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
