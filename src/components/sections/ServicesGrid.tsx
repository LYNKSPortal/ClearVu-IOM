import { services } from '@/data/services'
import { ServiceCard } from './ServiceCard'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function ServicesGrid() {
  const displayServices = services.slice(0, 8)

  return (
    <section className="section-padding bg-light relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-[0.65]" />
      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-12">
          <span className="section-label">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            What We Do
          </span>
          <h2 className="section-title mb-4">
            Complete Technology Solutions for the Isle of Man
          </h2>
          <p className="text-muted max-w-2xl mx-auto leading-relaxed">
            From TV and satellite installations to Starlink, smart home, CCTV, and commercial AV,
            CleerVu delivers expert technology solutions for homes and businesses.
          </p>
        </AnimatedSection>

        {/* Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {displayServices.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <AnimatedSection className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-200"
          >
            View all services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
