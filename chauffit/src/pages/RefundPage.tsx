import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function RefundPage() {
  return (
    <>
      <SEO
        title="Refund Policy | Chauffit"
        description="Chauffit's Refund Policy. Learn about our refund and cancellation policies for driver booking services."
        url="https://www.chauffit.in/refund"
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
              Refund Policy
            </h1>
            <p className="text-text-secondary mb-8">Last updated: February 2026</p>

            <div className="prose prose-lg prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">1. Overview</h2>
                <p className="text-text-secondary leading-relaxed">
                  At Chauffit, we strive to provide excellent service. This Refund Policy outlines the 
                  circumstances under which refunds may be issued and the process for requesting them.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">2. Cancellation by Customer</h2>
                <div className="space-y-4 text-text-secondary">
                  <p><strong className="text-text-primary">Before Driver Assignment:</strong> Full refund, no cancellation fee.</p>
                  <p><strong className="text-text-primary">After Driver Assignment (before arrival):</strong> Partial refund minus cancellation fee.</p>
                  <p><strong className="text-text-primary">After Driver Arrival:</strong> No refund for the base fare; waiting charges may apply.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">3. Cancellation by Driver</h2>
                <p className="text-text-secondary leading-relaxed">
                  If a driver cancels after accepting your booking, you will receive a full refund of any 
                  amount charged. We will also prioritize matching you with another available driver.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">4. Service Issues</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Refunds may be considered in the following situations:
                </p>
                <ul className="list-disc list-inside space-y-2 text-text-secondary">
                  <li>Driver no-show without cancellation</li>
                  <li>Significant delay in driver arrival (subject to investigation)</li>
                  <li>Trip not completed due to driver-related issues</li>
                  <li>Incorrect charges or billing errors</li>
                  <li>Duplicate charges</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">5. Non-Refundable Situations</h2>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Refunds will generally not be issued for:
                </p>
                <ul className="list-disc list-inside space-y-2 text-text-secondary">
                  <li>Completed trips without valid complaints</li>
                  <li>Customer-initiated changes during the trip</li>
                  <li>Delays due to traffic or external factors</li>
                  <li>Dissatisfaction with route taken (unless significantly longer)</li>
                  <li>Issues with customer's own vehicle</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">6. Refund Process</h2>
                <div className="space-y-4 text-text-secondary">
                  <p><strong className="text-text-primary">Step 1:</strong> Submit a refund request through the app within 7 days of the trip.</p>
                  <p><strong className="text-text-primary">Step 2:</strong> Provide trip details and reason for the refund request.</p>
                  <p><strong className="text-text-primary">Step 3:</strong> Our team will review your request within 3-5 business days.</p>
                  <p><strong className="text-text-primary">Step 4:</strong> If approved, refunds will be processed within 7-10 business days.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">7. Refund Methods</h2>
                <div className="space-y-4 text-text-secondary">
                  <p><strong className="text-text-primary">Original Payment Method:</strong> Refunds are typically processed to the original payment method.</p>
                  <p><strong className="text-text-primary">Chauffit Credits:</strong> In some cases, refunds may be issued as app credits for faster processing.</p>
                  <p><strong className="text-text-primary">Bank Transfer:</strong> For cash payments, refunds may be processed via bank transfer.</p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">8. Disputes</h2>
                <p className="text-text-secondary leading-relaxed">
                  If you disagree with a refund decision, you may escalate the matter by contacting our 
                  support team at{' '}
                  <a href="mailto:support@chauffit.in" className="text-accent-burgundy hover:text-accent-gold">
                    support@chauffit.in
                  </a>. 
                  All disputes will be reviewed by our senior support team.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">9. Promotional Credits</h2>
                <p className="text-text-secondary leading-relaxed">
                  Promotional credits and discounts are non-refundable and have no cash value. 
                  If a trip paid with promotional credits is cancelled, credits may be restored 
                  to your account at our discretion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-text-primary mb-4">10. Contact Us</h2>
                <p className="text-text-secondary leading-relaxed">
                  For refund-related queries, please contact:{' '}
                  <a href="mailto:support@chauffit.in" className="text-accent-burgundy hover:text-accent-gold">
                    support@chauffit.in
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