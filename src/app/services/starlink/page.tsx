import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { CTABanner } from '@/components/sections/CTABanner'
import { FAQAccordion } from '@/components/ui/FAQAccordion'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { starlinkFAQ } from '@/data/faq'
import {
  Check,
  Globe,
  Zap,
  Signal,
  Wifi,
  Home,
  Building2,
  MapPin,
  Shield,
} from 'lucide-react'
import { createPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = createPageMetadata(
  'Starlink Installation Isle of Man',
  'Professional Starlink satellite internet installation across the Isle of Man. Supplied, installed, and optimised by CleerVu qualified engineers.',
  '/services/starlink'
)

const benefits = [
  { icon: Zap, title: 'Fast Speeds', desc: '50–200+ Mbps download speeds, ideal for streaming, video calls, and business use.' },
  { icon: Signal, title: 'Low Latency', desc: '20–40ms latency — far lower than traditional satellite internet.' },
  { icon: Wifi, title: 'Reliable Connectivity', desc: 'Works anywhere with a clear view of the sky, including remote properties.' },
  { icon: Globe, title: 'Isle of Man Coverage', desc: 'Full coverage across the Isle of Man including rural and coastal areas.' },
]

const installProcess = [
  { step: '01', title: 'Get in Touch', desc: 'Contact us to discuss your requirements and get a quote.' },
  { step: '02', title: 'Site Assessment', desc: 'We visit your property to check for obstructions and plan the best installation position.' },
  { step: '03', title: 'Professional Installation', desc: 'Our engineers install and mount the dish, route cabling neatly, and configure your router.' },
  { step: '04', title: 'Account Setup', desc: 'We assist with setting up your Starlink account and activating your service.' },
  { step: '05', title: 'Testing & Handover', desc: 'We test speeds and performance, then walk you through how the system works.' },
]

const includesItems = [
  'Full dish installation & mounting',
  'Clean cable routing & trunking',
  'Router placement & configuration',
  'Account setup support',
  'Speed & connection testing',
  'Basic Wi-Fi optimisation',
  'Kit supplied (or customer supplied)',
  'Roof, wall, or ground mount options',
]

export default function StarlinkPage() {
  return (
    <>
      <PageHero
        title="Starlink Installation Across the Isle of Man"
        subtitle="Fast, reliable satellite internet for homes, businesses, and remote properties. Professionally installed by CleerVu engineers."
        breadcrumbs={[
          { label: 'Services', href: '/services' },
          { label: 'Starlink' },
        ]}
        badge="Starlink Installation"
        fallingIcons="globe"
      />

      {/* Main content */}
      <section className="section-padding bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection direction="right">
              <span className="section-label">
                <Globe className="w-4 h-4" />
                Why Starlink?
              </span>
              <h2 className="section-title mb-5">The Internet You&apos;ve Been Waiting For</h2>
              <p className="text-muted leading-relaxed mb-4">
                Starlink by SpaceX delivers high-speed, low-latency satellite internet via a
                constellation of low-Earth orbit satellites — giving homes and businesses access
                to fast broadband regardless of location.
              </p>
              <p className="text-muted leading-relaxed mb-4">
                For the Isle of Man, where traditional broadband can be patchy — especially in
                rural areas, farms, and coastal properties — Starlink offers a genuine
                alternative to slow or unreliable connections.
              </p>
              <p className="text-muted leading-relaxed mb-8">
                CleerVu supplies and installs Starlink systems across the whole island. Our
                engineers handle the mounting, cabling, routing, and account setup so everything
                works perfectly from day one.
              </p>

              <ul className="space-y-2.5">
                {includesItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.15} className="space-y-4">
              {/* Benefits */}
              {benefits.map((b, i) => (
                <div key={i} className="flex gap-4 p-5 rounded-2xl bg-light border border-border hover:border-primary/20 hover:shadow-card transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <b.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm mb-1">{b.title}</h3>
                    <p className="text-xs text-muted leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section-padding bg-light relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.5]" />
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="section-label">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Perfect For
            </span>
            <h2 className="section-title mb-4">Who Benefits From Starlink?</h2>
          </AnimatedSection>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Home, title: 'Rural Homes', desc: 'Properties in areas where fibre or cable broadband is unavailable or slow.' },
              { icon: MapPin, title: 'Remote Farms', desc: 'Agricultural properties with no viable broadband alternative.' },
              { icon: Building2, title: 'Businesses', desc: 'Commercial properties needing a reliable broadband backup or primary connection.' },
              { icon: Globe, title: 'Coastal Properties', desc: 'Homes and businesses on the coast with line-of-sight to the sky.' },
              { icon: Wifi, title: 'Holiday Lets', desc: 'Holiday accommodation wanting to offer high-speed Wi-Fi to guests.' },
              { icon: Shield, title: 'Redundancy', desc: 'Businesses wanting a backup internet connection for continuity.' },
            ].map((item, i) => (
              <StaggerItem key={i}>
                <div className="p-5 rounded-2xl bg-white border border-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Installation process */}
      <section className="section-padding bg-dark relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/15 rounded-full blur-[100px]" />
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="section-label text-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Our Process
            </span>
            <h2 className="section-title-white mb-4">How Our Starlink Installation Works</h2>
            <p className="text-white/60 max-w-xl mx-auto">
              From first contact to working internet — here&apos;s what to expect.
            </p>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {installProcess.map((step, i) => (
              <AnimatedSection key={i} delay={i * 0.1} direction="up">
                <div className="glass-card p-5 h-full">
                  <div className="text-primary font-black text-3xl mb-3">{step.step}</div>
                  <h3 className="text-white font-bold text-sm mb-2">{step.title}</h3>
                  <p className="text-white/60 text-xs leading-relaxed">{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              FAQs
            </span>
            <h2 className="section-title mb-4">Starlink Installation Questions</h2>
          </AnimatedSection>
          <AnimatedSection>
            <FAQAccordion faqs={starlinkFAQ} />
          </AnimatedSection>
        </div>
      </section>

      <CTABanner
        title="Ready to Install Starlink?"
        subtitle="Contact CleerVu today to discuss your property and get a quote for professional Starlink installation on the Isle of Man."
        primaryLabel="Book Installation"
        primaryHref="/contact"
        secondaryLabel="(01624) 623979"
        secondaryHref="tel:+441624623979"
      />
    </>
  )
}
