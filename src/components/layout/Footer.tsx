import Image from 'next/image'
import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook } from 'lucide-react'

const footerServices = [
  { label: 'TV & AV Installations', href: '/services/tv-av' },
  { label: 'Starlink Installation', href: '/services/starlink' },
  { label: 'Aerial & Satellite', href: '/services/aerial-satellite' },
  { label: 'Wi-Fi & Networking', href: '/services/wifi-networking' },
  { label: 'Smart Home', href: '/services/smart-home' },
  { label: 'CCTV & Security', href: '/services/cctv' },
  { label: 'Commercial & Government', href: '/services/commercial' },
  { label: 'Media Servers & Racks', href: '/services/media-servers' },
]

const footerLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Starlink', href: '/services/starlink' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
]

export function Footer() {
  return (
    <footer className="bg-dark text-white" aria-label="Site footer">
      {/* Main footer */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4" aria-label="CleerVu Home">
              <Image
                src="/images/white-version-big.png"
                alt="CleerVu"
                width={140}
                height={43}
                className="h-11 w-auto"
              />
            </Link>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Trusted AV, satellite, Starlink, Wi-Fi, smart home, CCTV, and commercial technology
              specialists across the Isle of Man.
            </p>
            {/* Social */}
            <a
              href="https://www.facebook.com/CleerVu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
              aria-label="CleerVu on Facebook"
            >
              <Facebook className="w-4 h-4" />
              Follow on Facebook
            </a>
          </div>

          {/* Services column */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Services</h3>
            <ul className="space-y-2.5">
              {footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+441624623979"
                  className="flex items-start gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white/40 text-xs mb-0.5">Call us</div>
                    (01624) 623979
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@cleervu.com"
                  className="flex items-start gap-3 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white/40 text-xs mb-0.5">Email us</div>
                    hello@cleervu.com
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-white/60">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-white/40 text-xs mb-0.5">Visit us</div>
                    Unit B4 Eden Business Park
                    <br />
                    Isle of Man, IM4 2AY
                  </div>
                </div>
              </li>
            </ul>

            {/* CTA */}
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:shadow-primary"
              >
                Book a Visit
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} CleerVu. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/20">·</span>
            <Link
              href="/cookie-policy"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
