import Link from 'next/link'
import { Phone, CalendarCheck } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

interface CTABannerProps {
  title?: string
  subtitle?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
  variant?: 'primary' | 'dark'
}

export function CTABanner({
  title = 'Ready to Get Started?',
  subtitle = 'Contact our friendly team today for a free consultation or to book a site visit.',
  primaryLabel = 'Book a Visit',
  primaryHref = '/contact',
  secondaryLabel = '(01624) 623979',
  secondaryHref = 'tel:+441624623979',
  variant = 'primary',
}: CTABannerProps) {
  const isDark = variant === 'dark'

  return (
    <section
      className={`relative overflow-hidden py-16 md:py-20 ${isDark ? 'bg-dark' : 'bg-primary'}`}
    >
      {/* Background patterns */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      {!isDark && (
        <>
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/4" />
        </>
      )}

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-tight mb-4 ${
              isDark ? 'text-white' : 'text-white'
            }`}
          >
            {title}
          </h2>
          <p
            className={`text-lg max-w-xl mx-auto mb-10 leading-relaxed ${
              isDark ? 'text-white/60' : 'text-white/80'
            }`}
          >
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={primaryHref}
              className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-primary hover:bg-primary-dark text-white hover:shadow-primary'
                  : 'bg-white hover:bg-gray-50 text-primary hover:shadow-lg'
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              {primaryLabel}
            </Link>
            <a
              href={secondaryHref}
              className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/30'
              }`}
            >
              <Phone className="w-4 h-4" />
              {secondaryLabel}
            </a>
          </div>
          <p
            className={`text-sm mt-6 ${isDark ? 'text-white/30' : 'text-white/60'}`}
          >
            Minimum £50 site attendance charge. No call-out fees for phone enquiries.
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}
