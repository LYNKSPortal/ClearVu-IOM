import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { ContactForm } from '@/components/forms/ContactForm'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Phone, Mail, MapPin, Clock, Facebook } from 'lucide-react'
import { createPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = createPageMetadata(
  'Contact & Book a Visit',
  'Contact CleerVu to book a site visit, get a quote, or enquire about our AV, Starlink, Wi-Fi, smart home, CCTV, and commercial technology services.',
  '/contact'
)

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch With CleerVu"
        subtitle="Book a site visit, request a quote, or simply ask us a question. Our friendly team is ready to help."
        breadcrumbs={[{ label: 'Contact' }]}
        badge="Contact Us"
        fallingIcons="phone"
      />

      <section className="section-padding bg-light relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.5]" />
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Sidebar */}
            <AnimatedSection direction="right" className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>

              <div className="space-y-5 mb-8">
                <a
                  href="tel:+441624623979"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors duration-200">
                    <Phone className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-0.5 font-medium">Phone</p>
                    <p className="font-bold text-gray-900 group-hover:text-primary transition-colors">
                      (01624) 623979
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:hello@cleervu.com"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors duration-200">
                    <Mail className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-0.5 font-medium">Email</p>
                    <p className="font-bold text-gray-900 group-hover:text-primary transition-colors">
                      hello@cleervu.com
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-0.5 font-medium">Address</p>
                    <p className="font-medium text-gray-900">
                      Unit B4 Eden Business Park
                      <br />
                      Isle of Man, IM4 2AY
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-0.5 font-medium">Hours</p>
                    <p className="font-medium text-gray-900 text-sm leading-relaxed">
                      Mon–Fri: 8:30am – 5:30pm
                      <br />
                      Sat: 9:00am – 1:00pm
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://www.facebook.com/CleerVu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-white bg-[#1877f2] hover:bg-[#166fe5] px-5 py-2.5 rounded-xl transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Follow on Facebook
              </a>

              {/* Notice */}
              <div className="mt-8 p-4 rounded-xl bg-amber-50 border border-amber-200">
                <p className="text-sm text-amber-800 leading-relaxed">
                  <strong>Minimum Site Attendance:</strong> A minimum charge of £50 applies to
                  all onsite visits. There is no charge for phone enquiries.
                </p>
              </div>
            </AnimatedSection>

            {/* Form */}
            <AnimatedSection direction="left" delay={0.1} className="lg:col-span-3">
              <div className="bg-white rounded-3xl border border-border shadow-card p-6 md:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Send an Enquiry</h2>
                <p className="text-sm text-muted mb-6">
                  Fill in the form below and we&apos;ll get back to you as soon as possible.
                </p>
                <ContactForm />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  )
}
