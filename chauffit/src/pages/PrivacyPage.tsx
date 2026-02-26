import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function PrivacyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy | Chauffit"
        description="Chauffit's Privacy Policy. Learn how we collect, use, and protect your personal information."
        url="https://www.chauffit.in/privacy"
      />

      <section className="pt-32 pb-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-8">
              Privacy Policy
            </h1>
            <p className="text-text-secondary mb-8">Last updated: February 2026</p>

            <div className="prose prose-lg prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">1. Introduction</h2>
                <p className="text-text-secondary leading-relaxed">
                  Chauffit ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy 
                  explains how we collect, use, disclose, and safeguard your information when you use our 
                  mobile application and services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">2. Information We Collect</h2>
                <div className="space-y-4 text-text-secondary">
                  <p><strong className="text-text-primary">Personal Information:</strong> Name, email address, phone number, and profile photo when you create an account.</p>
                  <p><strong className="text-text-primary">Location Data:</strong> Real-time location information to connect you with nearby drivers and track trips.</p>
                  <p><strong className="text-text-primary">Payment Information:</strong> Payment method details processed securely through our payment partners.</p>
                  <p><strong className="text-text-primary">Usage Data:</strong> Information about how you use our app, including trip history and preferences.</p>
                  <p><strong className="text-text-primary">Device Information:</strong> Device type, operating system, and unique device identifiers.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">3. How We Use Your Information</h2>
                <ul className="list-disc list-inside space-y-2 text-text-secondary">
                  <li>To provide and maintain our services</li>
                  <li>To match you with available drivers</li>
                  <li>To process payments and transactions</li>
                  <li>To send service-related communications</li>
                  <li>To improve our services and user experience</li>
                  <li>To ensure safety and security</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">4. Information Sharing</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  We may share your information with:
                </p>
                <ul className="list-disc list-inside space-y-2 text-text-secondary">
                  <li><strong className="text-text-primary">Drivers:</strong> Limited information necessary to complete your trip</li>
                  <li><strong className="text-text-primary">Service Providers:</strong> Third parties who help us operate our services</li>
                  <li><strong className="text-text-primary">Legal Authorities:</strong> When required by law or to protect rights and safety</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">5. Data Security</h2>
                <p className="text-text-secondary leading-relaxed">
                  We implement appropriate technical and organizational measures to protect your personal 
                  information against unauthorized access, alteration, disclosure, or destruction. However, 
                  no method of transmission over the Internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">6. Your Rights</h2>
                <p className="text-text-secondary leading-relaxed mb-4">You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 text-text-secondary">
                  <li>Access and receive a copy of your personal data</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data (subject to legal requirements)</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Withdraw consent for location tracking</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">7. Data Retention</h2>
                <p className="text-text-secondary leading-relaxed">
                  We retain your personal information for as long as necessary to provide our services 
                  and comply with legal obligations. Trip data is retained for a period of 3 years for 
                  safety and legal purposes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">8. Children's Privacy</h2>
                <p className="text-text-secondary leading-relaxed">
                  Our services are not intended for individuals under the age of 18. We do not knowingly 
                  collect personal information from children.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">9. Changes to This Policy</h2>
                <p className="text-text-secondary leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes 
                  by posting the new policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">10. Contact Us</h2>
                <p className="text-text-secondary leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us at:{' '}
                  <a href="mailto:privacy@chauffit.in" className="text-accent-burgundy hover:text-accent-gold">
                    privacy@chauffit.in
                  </a>
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}