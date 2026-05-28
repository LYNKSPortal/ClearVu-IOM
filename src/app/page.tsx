import { HeroSection } from '@/components/sections/HeroSection'
import { StatsCounter } from '@/components/sections/StatsCounter'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { StarlinkFeature } from '@/components/sections/StarlinkFeature'
import { TestimonialsSlider } from '@/components/sections/TestimonialsSlider'
import { CommunitySection } from '@/components/sections/CommunitySection'
import { CTABanner } from '@/components/sections/CTABanner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsCounter />
      <ServicesGrid />
      <StarlinkFeature />
      <CommunitySection />
      <TestimonialsSlider />
      <CTABanner
        title="Ready to Transform Your Home or Business?"
        subtitle="Get in touch with our experienced team for a free consultation or to book a site visit across the Isle of Man."
        primaryLabel="Book a Visit"
        primaryHref="/contact"
        secondaryLabel="(01624) 623979"
        secondaryHref="tel:+441624623979"
      />
    </>
  )
}
