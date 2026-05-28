import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/sections/PageHero'
import { CTABanner } from '@/components/sections/CTABanner'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { services } from '@/data/services'
import { Check, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services
    .filter((s) => s.href !== '/services/starlink')
    .map((s) => ({ slug: s.href.replace('/services/', '') }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.href === `/services/${slug}`)
  if (!service) return {}
  return {
    title: `${service.title} | CleerVu Isle of Man`,
    description: `Professional ${service.title} services across the Isle of Man by CleerVu.`,
  }
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = services.find((s) => s.href === `/services/${slug}`)
  if (!service) return notFound()

  const relatedServices = services.filter((s) => s.id !== service.id).slice(0, 3)

  return (
    <>
      <PageHero
        title={service.title}
        subtitle={service.description}
        breadcrumbs={[
          { label: 'Services', href: '/services' },
          { label: service.shortTitle },
        ]}
        badge={service.shortTitle}
        fallingIcons={slug === 'tv-av' ? 'tv' : slug === 'smart-home' ? 'home' : slug === 'aerial-satellite' ? 'satellite' : slug === 'wifi-networking' ? 'wifi' : slug === 'cctv' ? 'camera' : slug === 'commercial' ? 'building' : slug === 'media-servers' ? 'server' : undefined}
      />

      {/* Main content */}
      <section className="section-padding bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Body content */}
            <AnimatedSection direction="right" className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-5">
                Professional {service.shortTitle} on the Isle of Man
              </h2>
              <div className="space-y-4 text-muted leading-relaxed text-sm mb-8">
                <p>{service.description}</p>
                <p>
                  Our qualified engineers deliver clean, professional installations for homes
                  and businesses of all sizes across the Isle of Man, with friendly service
                  and genuine expertise built over 50+ years.
                </p>
              </div>

              {/* Features */}
              <h3 className="font-bold text-gray-900 mb-4">What&apos;s Included</h3>
              <div className="grid sm:grid-cols-2 gap-2.5 mb-8">
                {service.features.map((feature: string, i: number) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm text-muted">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="btn-primary">
                  Book a Visit
                </Link>
                <a href="tel:+441624623979" className="btn-outline">
                  Call (01624) 623979
                </a>
              </div>
            </AnimatedSection>

            {/* Sidebar */}
            <AnimatedSection direction="left" delay={0.15}>
              {/* Quick info card */}
              <div className="bg-light border border-border rounded-2xl p-6 mb-5">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">Quick Info</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Service Area</span>
                    <span className="font-semibold text-gray-900">Isle of Man</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Premises</span>
                    <span className="font-semibold text-gray-900">Residential & Commercial</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Min. Callout</span>
                    <span className="font-semibold text-gray-900">£50</span>
                  </div>
                </div>
              </div>

              {/* Contact card */}
              <div className="bg-primary rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-2">Ready to Book?</h3>
                <p className="text-white/80 text-xs mb-4 leading-relaxed">
                  Get in touch with our team today for a quote or to arrange a site visit.
                </p>
                <Link
                  href="/contact"
                  className="block text-center bg-white text-primary font-semibold text-sm py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Book a Visit
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="section-padding bg-light relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.5]" />
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <h2 className="text-xl font-bold text-gray-900">Related Services</h2>
          </AnimatedSection>
          <StaggerContainer className="grid sm:grid-cols-3 gap-5">
            {relatedServices.map((s) => (
              <StaggerItem key={s.id}>
                <Link
                  href={s.href}
                  className="group flex items-start gap-3 p-5 rounded-2xl bg-white border border-border hover:border-primary/20 hover:shadow-card transition-all duration-300"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-gray-900 group-hover:text-primary transition-colors mb-1">
                      {s.shortTitle}
                    </h3>
                    <p className="text-xs text-muted line-clamp-2">{s.description}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0 mt-0.5" />
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTABanner
        title={`Ready for ${service.shortTitle}?`}
        subtitle="Contact CleerVu for a free consultation or to book a site visit anywhere on the Isle of Man."
        primaryLabel="Book a Visit"
        primaryHref="/contact"
        secondaryLabel="(01624) 623979"
        secondaryHref="tel:+441624623979"
      />
    </>
  )
}
