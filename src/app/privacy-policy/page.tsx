import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { createPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = createPageMetadata(
  'Privacy Policy',
  'CleerVu Privacy Policy — how we collect, use, and protect your personal data.',
  '/privacy-policy'
)

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="How CleerVu collects, uses, and protects your personal information."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray max-w-none">
            <p className="text-muted text-sm mb-8">Last updated: January 2025</p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Who We Are</h2>
            <p className="text-muted leading-relaxed mb-6">
              CleerVu (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a technology
              installation company based at Unit B4 Eden Business Park, Isle of Man, IM4 2AY.
              We can be contacted at{' '}
              <a href="mailto:hello@cleervu.com" className="text-primary hover:underline">
                hello@cleervu.com
              </a>{' '}
              or by telephone on (01624) 623979.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">2. What Data We Collect</h2>
            <p className="text-muted leading-relaxed mb-3">
              When you contact us, submit an enquiry, or use our website, we may collect:
            </p>
            <ul className="text-muted space-y-1 mb-6 list-disc pl-5">
              <li>Name, email address, and phone number</li>
              <li>Address or location information for site visits</li>
              <li>Details of the service enquiry or work requested</li>
              <li>Photos or files you upload with your enquiry</li>
              <li>Technical data such as IP address and browser information</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mb-3">3. How We Use Your Data</h2>
            <p className="text-muted leading-relaxed mb-3">We use your data to:</p>
            <ul className="text-muted space-y-1 mb-6 list-disc pl-5">
              <li>Respond to your enquiry and arrange site visits</li>
              <li>Provide quotes and deliver our services</li>
              <li>Send appointment reminders or follow-up communications</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Legal Basis for Processing</h2>
            <p className="text-muted leading-relaxed mb-6">
              We process your data on the basis of your consent (when you submit an enquiry),
              the performance of a contract (when we carry out work for you), and our legitimate
              interests in running our business.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">5. Data Sharing</h2>
            <p className="text-muted leading-relaxed mb-6">
              We do not sell your personal data to third parties. We may share your data with
              trusted service providers (such as email and cloud services) who process data
              on our behalf, and where required by law.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">6. Data Retention</h2>
            <p className="text-muted leading-relaxed mb-6">
              We retain your data for as long as necessary to provide our services and for up
              to 7 years for accounting and legal purposes. Enquiries that do not result in
              work are typically deleted after 12 months.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">7. Your Rights</h2>
            <p className="text-muted leading-relaxed mb-3">
              Under applicable data protection law, you have the right to:
            </p>
            <ul className="text-muted space-y-1 mb-6 list-disc pl-5">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to or restrict processing</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
            </ul>

            <h2 className="text-xl font-bold text-gray-900 mb-3">8. Cookies</h2>
            <p className="text-muted leading-relaxed mb-6">
              Our website uses cookies to improve your experience. Please see our{' '}
              <a href="/cookie-policy" className="text-primary hover:underline">
                Cookie Policy
              </a>{' '}
              for full details.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">9. Contact Us</h2>
            <p className="text-muted leading-relaxed">
              If you have any questions about this policy or wish to exercise your rights,
              please contact us at{' '}
              <a href="mailto:hello@cleervu.com" className="text-primary hover:underline">
                hello@cleervu.com
              </a>{' '}
              or write to us at Unit B4 Eden Business Park, Isle of Man, IM4 2AY.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
