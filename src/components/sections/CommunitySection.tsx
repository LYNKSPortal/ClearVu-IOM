import Link from 'next/link'
import { Heart, Trophy, Users, MapPin } from 'lucide-react'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'


const highlights = [
  {
    icon: Trophy,
    title: 'CleerVu Classic Golf',
    description: 'Our annual charity golf tournament has raised £8,000+ for Mannin Cancers and other Isle of Man causes.',
  },
  {
    icon: Heart,
    title: 'Cancer Awareness Support',
    description: 'Proud supporters of prostate cancer awareness campaigns and fundraising across the Isle of Man.',
  },
  {
    icon: Users,
    title: '2K+ Facebook Community',
    description: 'Over 2,000 local followers keeping up with our latest installations, tips, and community news.',
  },
  {
    icon: MapPin,
    title: 'Isle of Man Born & Bred',
    description: 'A local business serving local people. We understand the Isle of Man and its communities.',
  },
]

export function CommunitySection() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left text */}
          <AnimatedSection direction="right">
            <span className="section-label">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Our Community
            </span>
            <h2 className="section-title mb-5">
              Trusted Across the Isle of Man
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              For over 50 years, CleerVu has supported homes, businesses, and community projects
              across the Isle of Man with trusted AV, satellite, Wi-Fi, Starlink, smart home,
              CCTV, and commercial technology solutions.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              From home cinema installations and Starlink systems to charity events and commercial
              projects, we&apos;re proud to be part of the local community.
            </p>
            <Link href="/about" className="btn-primary">
              Our Story
            </Link>
          </AnimatedSection>

          {/* Right highlights */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <StaggerItem key={i}>
                <div className="p-5 rounded-2xl bg-light border border-border hover:border-primary/20 hover:shadow-card transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-sm">{item.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
