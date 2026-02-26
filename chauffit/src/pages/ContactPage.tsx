import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import AnimatedSection from '../components/AnimatedSection';

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us | Chauffit - Professional Drivers on Demand"
        description="Get in touch with Chauffit. We're here to help with your queries about driver services, partnerships, or career opportunities."
        url="https://www.chauffit.in/contact"
      />

      <section className="pt-32 pb-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-text-secondary">
              We're here to help. Reach out to us for any queries or support.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <AnimatedSection>
                <div className="glass-elevated rounded-2xl p-8 h-full">
                  <div className="w-12 h-12 rounded-full bg-accent-burgundy/20 flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-accent-burgundy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">Email Support</h3>
                  <p className="text-text-secondary mb-4">For general inquiries and customer support</p>
                  <a href="mailto:support@chauffit.in" className="text-accent-burgundy hover:text-accent-gold transition-colors">
                    support@chauffit.in
                  </a>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <div className="glass-elevated rounded-2xl p-8 h-full">
                  <div className="w-12 h-12 rounded-full bg-accent-burgundy/20 flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-accent-burgundy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">Business Partnerships</h3>
                  <p className="text-text-secondary mb-4">For corporate and business inquiries</p>
                  <a href="mailto:business@chauffit.in" className="text-accent-burgundy hover:text-accent-gold transition-colors">
                    business@chauffit.in
                  </a>
                </div>
              </AnimatedSection>
            </div>

            <AnimatedSection>
              <div className="glass-elevated rounded-3xl p-8 md:p-12">
                <h2 className="text-2xl font-bold text-text-primary mb-6">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  {[
                    {
                      q: 'How do I book a driver?',
                      a: 'Download the Chauffit app from Google Play or App Store, sign up, and book a driver in just a few taps.',
                    },
                    {
                      q: 'What areas do you serve?',
                      a: 'We currently operate across Delhi NCR, including Delhi, Gurgaon, Noida, Faridabad, and Ghaziabad.',
                    },
                    {
                      q: 'How are drivers verified?',
                      a: 'All drivers undergo comprehensive background checks, license verification, and professional training before onboarding.',
                    },
                    {
                      q: 'What payment methods do you accept?',
                      a: 'We accept UPI, credit/debit cards, net banking, and cash payments.',
                    },
                  ].map((faq, index) => (
                    <div key={index} className="pb-6 border-b border-border last:border-0 last:pb-0">
                      <h3 className="text-lg font-semibold text-text-primary mb-2">{faq.q}</h3>
                      <p className="text-text-secondary">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection className="mt-12">
              <div className="glass rounded-2xl p-8 text-center">
                <h3 className="text-xl font-semibold text-text-primary mb-4">Connect With Us</h3>
                <div className="flex justify-center gap-6">
                  {[
                    { href: 'https://www.instagram.com/chauffit.in', label: 'Instagram' },
                    { href: 'https://www.linkedin.com/company/chauffit', label: 'LinkedIn' },
                    { href: 'https://x.com/chauffit', label: 'X (Twitter)' },
                    { href: 'https://www.facebook.com/chauffit', label: 'Facebook' },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-secondary hover:text-accent-burgundy transition-colors text-sm"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}