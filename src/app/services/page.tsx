import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { ServiceCard } from '@/components/sections/ServiceCard'
import { CTABanner } from '@/components/sections/CTABanner'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { services } from '@/data/services'
import { createPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = createPageMetadata(
  'Our Services',
  'Explore the full range of CleerVu technology installation services including Starlink, TV & AV, Wi-Fi, smart home, CCTV, home cinema, and commercial solutions.',
  '/services'
)

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Technology Solutions for Every Need"
        subtitle="From TV aerial fitting to full smart home systems, Starlink installations, and commercial AV — CleerVu covers everything."
        breadcrumbs={[{ label: 'Services' }]}
        badge="Our Services"
      />

      <section className="section-padding bg-light relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.5]" />
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="section-title mb-4">Everything CleerVu Can Do For You</h2>
            <p className="text-muted max-w-2xl mx-auto">
              All services are delivered by qualified engineers with over 50 years of combined
              Isle of Man experience. We serve residential, commercial, and government clients.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} className="h-full" />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner
        title="Not Sure Which Service You Need?"
        subtitle="Give us a call or send an enquiry. Our friendly team will help you find the right solution."
        primaryLabel="Book a Visit"
        primaryHref="/contact"
        secondaryLabel="(01624) 623979"
        secondaryHref="tel:+441624623979"
      />
    </>
  )
}
