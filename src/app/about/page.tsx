import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { CTABanner } from '@/components/sections/CTABanner'
import { AboutCommunitySection } from '@/components/sections/AboutCommunitySection'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { Shield, Award, Users, MapPin, Heart, CheckCircle2, Trophy, Star } from 'lucide-react'
import { createPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = createPageMetadata(
  'About CleerVu',
  'Over 50 years of trusted AV, satellite, Starlink, Wi-Fi, and smart technology installation across the Isle of Man.',
  '/about'
)

const values = [
  { icon: Shield, title: 'Trusted & Reliable', desc: 'Over 50 years of building trust with Isle of Man homeowners and businesses.' },
  { icon: Award, title: 'Qualified Engineers', desc: 'Skilled, experienced engineers who take pride in clean, professional work.' },
  { icon: Users, title: 'Friendly & Approachable', desc: 'We explain things clearly and never pressure you into decisions.' },
  { icon: MapPin, title: 'Locally Based', desc: 'A true Isle of Man business, understanding local conditions and needs.' },
  { icon: Heart, title: 'Community Focused', desc: 'Active supporters of local charities, events, and community causes.' },
  { icon: CheckCircle2, title: 'Quality Guaranteed', desc: 'We don\'t leave until the job is done right and you\'re happy.' },
]

const timeline = [
  { year: '1970s', event: 'CleerVu founded on the Isle of Man, delivering trusted aerial and satellite services.' },
  { year: '1980s–90s', event: 'Expanded services to cover commercial, communal, and government installations across the island.' },
  { year: '2000s', event: 'Grew into AV, home cinema, and early smart home technology installation.' },
  { year: '2010s', event: 'Launched CCTV, Wi-Fi networking, and advanced commercial AV solutions.' },
  { year: '2020s', event: 'Became Isle of Man Starlink installation specialists, embracing cutting-edge satellite internet.' },
  { year: 'Today', event: 'A full-service technology company serving homes, businesses, and communities across the Isle of Man.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Over 50 Years of Trusted Technology Installation"
        subtitle="CleerVu has supported thousands of homes, businesses, and community projects across the Isle of Man."
        breadcrumbs={[{ label: 'About' }]}
        badge="Our Story"
        showWanderingIcons
      />

      {/* Story section */}
      <section className="section-padding bg-white">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection direction="right">
              <span className="section-label">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Who We Are
              </span>
              <h2 className="section-title mb-5">
                The Isle of Man&apos;s Trusted Technology Specialists
              </h2>
              <p className="text-muted leading-relaxed mb-4">
                CleerVu has supported thousands of homes, businesses, and community projects
                across the Isle of Man with reliable AV, satellite, Wi-Fi, smart home, home
                cinema, CCTV, and commercial technology solutions.
              </p>
              <p className="text-muted leading-relaxed mb-4">
                For over 50 years, our team has built a reputation for professional workmanship,
                honest advice, clean installations, friendly service, and dependable support.
              </p>
              <p className="text-muted leading-relaxed">
                From a single engineer fitting aerials in the 1970s to a full-service technology
                company installing Starlink systems, home cinemas, commercial AV, and smart home
                technology — CleerVu has grown with the Isle of Man.
              </p>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection direction="left" delay={0.15}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '50+', label: 'Years of Experience' },
                  { value: '2K+', label: 'Facebook Followers' },
                  { value: '100%', label: 'Isle of Man Coverage' },
                  { value: '£8K+', label: 'Raised for Local Causes' },
                ].map((stat, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-light border border-border text-center">
                    <div className="text-3xl font-black text-primary mb-1">{stat.value}</div>
                    <div className="text-sm text-muted font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-light relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.5]" />
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="section-label">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Our Values
            </span>
            <h2 className="section-title mb-4">Why Customers Choose CleerVu</h2>
          </AnimatedSection>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <StaggerItem key={i}>
                <div className="p-6 rounded-2xl bg-white border border-border shadow-card hover:shadow-card-hover transition-all duration-300 group hover:-translate-y-1">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <v.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="section-label">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Our History
            </span>
            <h2 className="section-title mb-4">50+ Years in the Making</h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <AnimatedSection key={i} delay={i * 0.08} direction="up">
                  <div className={`relative flex items-start gap-6 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                    <div className="absolute left-4 sm:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-1.5" />
                    <div className={`ml-10 sm:ml-0 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-10 sm:text-right' : 'sm:pl-10'}`}>
                      <span className="text-primary font-bold text-sm">{item.year}</span>
                      <p className="text-muted text-sm mt-1 leading-relaxed">{item.event}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AboutCommunitySection />

      <CTABanner
        title="Work With a Team You Can Trust"
        subtitle="Contact CleerVu today for expert advice, honest quotes, and professional installation across the Isle of Man."
      />
    </>
  )
}
