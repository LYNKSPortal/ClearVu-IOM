import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { GalleryGrid } from '@/components/sections/GalleryGrid'
import { CTABanner } from '@/components/sections/CTABanner'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { createPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = createPageMetadata(
  'Installation Gallery',
  'Browse our portfolio of TV, Starlink, smart home, CCTV, home cinema, and commercial AV installations across the Isle of Man.',
  '/gallery'
)

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Our Work Across the Isle of Man"
        subtitle="Browse our portfolio of professional TV, Starlink, Wi-Fi, home cinema, CCTV, and smart home installations."
        breadcrumbs={[{ label: 'Gallery' }]}
        badge="Project Gallery"
      />

      <section className="section-padding bg-light relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.5]" />
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-10">
            <h2 className="section-title mb-3">Recent Installations</h2>
            <p className="text-muted max-w-xl mx-auto">
              Every project is completed to the highest standard with clean cabling, professional
              mounting, and thorough testing.
            </p>
          </AnimatedSection>
          <GalleryGrid />
        </div>
      </section>

      <CTABanner
        title="Seen Something You Like?"
        subtitle="Contact our team to discuss your project and book a free site assessment."
        primaryLabel="Book a Visit"
        primaryHref="/contact"
        secondaryLabel="(01624) 623979"
        secondaryHref="tel:+441624623979"
      />
    </>
  )
}
