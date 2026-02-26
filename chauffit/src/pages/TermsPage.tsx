import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function TermsPage() {
  return (
    <>
      <SEO
        title="Terms of Service | Chauffit"
        description="Chauffit's Terms of Service. Read our terms and conditions for using the Chauffit platform and services."
        url="https://www.chauffit.in/terms"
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
              Terms of Service
            </h1>
            <p className="text-text-secondary mb-8">Last updated: February 2026</p>

            <div className="prose prose-lg prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">1. Acceptance of Terms</h2>
                <p className="text-text-secondary leading-relaxed">
                  By accessing or using the Chauffit application and services, you agree to be bound by 
                  these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">2. Description of Service</h2>
                <p className="text-text-secondary leading-relaxed">
                  Chauffit is a technology platform that connects vehicle owners with professional drivers. 
                  We facilitate the matching of customers who need drivers to operate their personal vehicles 
                  with verified, professional drivers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">3. User Accounts</h2>
                <div className="space-y-4 text-text-secondary">
                  <p>To use our services, you must create an account and provide accurate information.</p>
                  <p>You are responsible for maintaining the confidentiality of your account credentials.</p>
                  <p>You must be at least 18 years old to create an account.</p>
                  <p>You agree to notify us immediately of any unauthorized use of your account.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">4. User Responsibilities</h2>
                <p className="text-text-secondary leading-relaxed mb-4">As a customer, you agree to:</p>
                <ul className="list-disc list-inside space-y-2 text-text-secondary">
                  <li>Ensure your vehicle is in safe, roadworthy condition</li>
                  <li>Provide accurate pickup and drop-off locations</li>
                  <li>Treat drivers with respect and courtesy</li>
                  <li>Pay for services as agreed</li>
                  <li>Not engage in any illegal activities during trips</li>
                  <li>Maintain valid vehicle registration and insurance</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">5. Payments and Pricing</h2>
                <div className="space-y-4 text-text-secondary">
                  <p>Prices are displayed in the app before booking confirmation.</p>
                  <p>Payment is processed through our secure payment partners.</p>
                  <p>Additional charges may apply for waiting time, tolls, or extended trips.</p>
                  <p>Pricing may vary based on demand, time, and distance.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">6. Cancellation Policy</h2>
                <div className="space-y-4 text-text-secondary">
                  <p>You may cancel a booking at any time before the driver arrives.</p>
                  <p>Cancellation fees may apply if cancelled after a driver has been assigned.</p>
                  <p>Repeated cancellations may result in account restrictions.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">7. Liability and Disclaimers</h2>
                <div className="space-y-4 text-text-secondary">
                  <p>
                    Chauffit acts as a technology platform connecting customers with drivers. We are not 
                    a transportation company and do not provide transportation services directly.
                  </p>
                  <p>
                    While we verify drivers through background checks and training, we cannot guarantee 
                    the actions of individual drivers.
                  </p>
                  <p>
                    Users are responsible for maintaining appropriate vehicle insurance coverage.
                  </p>
                  <p>
                    To the maximum extent permitted by law, Chauffit shall not be liable for any indirect, 
                    incidental, or consequential damages.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">8. Safety</h2>
                <div className="space-y-4 text-text-secondary">
                  <p>All drivers undergo background verification and training.</p>
                  <p>Real-time GPS tracking is available for all trips.</p>
                  <p>In-app SOS features are available for emergencies.</p>
                  <p>Report any safety concerns immediately through the app or support channels.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">9. Intellectual Property</h2>
                <p className="text-text-secondary leading-relaxed">
                  The Chauffit name, logo, app, and all related content are protected by intellectual 
                  property laws. You may not use, copy, or distribute any content without our prior 
                  written consent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">10. Termination</h2>
                <p className="text-text-secondary leading-relaxed">
                  We reserve the right to suspend or terminate your account at any time for violation 
                  of these terms or any behavior that we deem harmful to the platform, other users, 
                  or drivers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">11. Governing Law</h2>
                <p className="text-text-secondary leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of India. 
                  Any disputes shall be subject to the exclusive jurisdiction of the courts in Delhi.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">12. Changes to Terms</h2>
                <p className="text-text-secondary leading-relaxed">
                  We may modify these Terms at any time. Continued use of the service after changes 
                  constitutes acceptance of the modified terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">13. Contact</h2>
                <p className="text-text-secondary leading-relaxed">
                  For questions about these Terms, contact us at:{' '}
                  <a href="mailto:legal@chauffit.in" className="text-accent-burgundy hover:text-accent-gold">
                    legal@chauffit.in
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