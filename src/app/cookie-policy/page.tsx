import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { createPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = createPageMetadata(
  'Cookie Policy',
  'CleerVu Cookie Policy — how we use cookies on our website.',
  '/cookie-policy'
)

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        title="Cookie Policy"
        subtitle="How CleerVu uses cookies and similar technologies on our website."
        breadcrumbs={[{ label: 'Cookie Policy' }]}
      />

      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray max-w-none">
            <p className="text-muted text-sm mb-8">Last updated: January 2025</p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">1. What Are Cookies?</h2>
            <p className="text-muted leading-relaxed mb-6">
              Cookies are small text files placed on your device when you visit a website. They
              help websites function correctly and provide information to website owners about
              how their site is being used.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">2. How We Use Cookies</h2>
            <p className="text-muted leading-relaxed mb-3">
              The CleerVu website uses the following types of cookies:
            </p>

            <div className="space-y-4 mb-6">
              <div className="p-4 rounded-xl bg-light border border-border">
                <h3 className="font-bold text-gray-900 text-sm mb-1">Essential Cookies</h3>
                <p className="text-muted text-sm leading-relaxed">
                  These are necessary for the website to function and cannot be disabled. They
                  are set in response to your actions such as setting your cookie preferences.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-light border border-border">
                <h3 className="font-bold text-gray-900 text-sm mb-1">Performance Cookies</h3>
                <p className="text-muted text-sm leading-relaxed">
                  These help us understand how visitors use our website so we can improve the
                  experience. Information collected is aggregated and anonymous.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-light border border-border">
                <h3 className="font-bold text-gray-900 text-sm mb-1">Functional Cookies</h3>
                <p className="text-muted text-sm leading-relaxed">
                  These remember your preferences (such as cookie consent) to provide a more
                  personalised experience.
                </p>
              </div>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Your Cookie Choices</h2>
            <p className="text-muted leading-relaxed mb-4">
              When you first visit our website, you will be shown a cookie consent banner
              allowing you to accept or decline non-essential cookies. You can change your
              preferences at any time by clearing your browser cookies and revisiting the site.
            </p>
            <p className="text-muted leading-relaxed mb-6">
              Most browsers allow you to control cookies through their settings. Disabling
              certain cookies may affect the functionality of our website.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Third-Party Cookies</h2>
            <p className="text-muted leading-relaxed mb-6">
              We may embed content from third-party services such as Facebook, which may set
              their own cookies. We do not control these cookies and recommend reviewing the
              privacy policies of those services.
            </p>

            <h2 className="text-xl font-bold text-gray-900 mb-3">5. More Information</h2>
            <p className="text-muted leading-relaxed">
              For further information about cookies and how to manage them, visit{' '}
              <a
                href="https://www.aboutcookies.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                aboutcookies.org
              </a>
              . For questions about how we use cookies, contact us at{' '}
              <a href="mailto:hello@cleervu.com" className="text-primary hover:underline">
                hello@cleervu.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
