import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import IPhoneMockup from '../components/IPhoneMockup';
import AnimatedSection from '../components/AnimatedSection';
import StickyDownloadCTA from '../components/StickyDownloadCTA';

const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Chauffit',
  description: 'Professional drivers on demand in Delhi NCR. Book verified drivers to operate your own vehicle starting at ₹99.',
  url: 'https://www.chauffit.in',
  telephone: '+91-XXXXXXXXXX',
  email: 'support@chauffit.in',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Delhi',
    addressRegion: 'Delhi NCR',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '28.6139',
    longitude: '77.2090',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  priceRange: '₹₹',
  areaServed: {
    '@type': 'City',
    name: 'Delhi NCR',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '2500',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does it cost to hire a driver on Chauffit?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'One-way trips start at ₹99, while hourly hire starts at ₹199 per hour with unlimited stops and flexible scheduling.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are Chauffit drivers verified and safe?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, all Chauffit drivers undergo thorough background checks, license verification, and professional training. We provide real-time GPS tracking and in-app SOS features for your safety.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Chauffit available 24/7?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, Chauffit operates 24/7 across Delhi NCR, making professional drivers available whenever you need them.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between one-way and hourly hire?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'One-way trips are for single journeys from point A to point B. Hourly hire gives you a driver for a set duration with unlimited stops, multiple destinations, and complete flexibility.',
      },
    },
  ],
};

const scenarios = [
  { icon: '🍷', title: 'After Party', description: 'Get home safely after celebrations' },
  { icon: '✈️', title: 'Airport Rides', description: 'One-way trips starting at ₹99' },
  { icon: '🏥', title: 'Medical Visits', description: 'Reliable transport for appointments' },
  { icon: '🛍️', title: 'Shopping Trips', description: 'Multiple stops, one booking' },
  { icon: '🏢', title: 'Office Commute', description: 'Daily reliable transportation' },
  { icon: '👨‍👩‍👧', title: 'Family Outings', description: 'Safe drivers for family trips' },
  { icon: '🌙', title: 'Late Night', description: '24/7 availability for any hour' },
  { icon: '🎯', title: 'Custom Routes', description: 'Unlimited stops with hourly hire' },
];

const safetyFeatures = [
  { title: 'Verified Drivers', description: 'Background checks, license verification, and professional training' },
  { title: 'Real-Time Tracking', description: 'Live GPS tracking and trip monitoring for complete transparency' },
  { title: 'In-App SOS', description: 'Emergency button connects you instantly to support and authorities' },
  { title: 'Rating System', description: 'Community-driven ratings ensure consistent quality and accountability' },
];

export default function HomePage() {
  return (
    <>
      <SEO schema={homeSchema} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <StickyDownloadCTA />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-burgundy/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="container-custom py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="inline-block"
                >
                  <div className="glass px-4 py-2 rounded-full text-sm text-text-secondary">
                    Delhi NCR's Most Trusted Driver Platform
                  </div>
                </motion.div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                  <span className="text-text-primary">Professional drivers</span>
                  <br />
                  <span className="text-gradient">on demand</span>
                </h1>

                <p className="text-xl md:text-2xl text-text-secondary leading-relaxed">
                  Starting at <span className="text-text-primary font-semibold">₹99</span>
                </p>

                <p className="text-lg text-text-secondary leading-relaxed max-w-xl">
                  We provide verified, professional drivers to operate your own vehicle. 
                  Not a cab service — <span className="text-text-primary">your car, our expert drivers.</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  href="https://play.google.com/store/apps/details?id=com.chauffit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-lg px-10"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                  </svg>
                  Download Now
                </motion.a>
                <a href="#how-it-works" className="btn-secondary">
                  Learn More
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-text-primary">50K+</div>
                  <div className="text-sm text-text-secondary">Active Users</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-text-primary">4.8★</div>
                  <div className="text-sm text-text-secondary">Rating</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-text-primary">24/7</div>
                  <div className="text-sm text-text-secondary">Available</div>
                </div>
              </div>
            </motion.div>

            <div className="relative lg:pl-12">
              <IPhoneMockup />
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section-padding bg-surface/30">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              How Chauffit Works
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Professional drivers at your fingertips in three simple steps
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Open the App', description: 'Enter your pickup location and destination. Choose between one-way trip or flexible hourly hire.' },
              { step: '02', title: 'Get Matched', description: 'We assign a verified, professional driver within minutes. View their profile, rating, and ID before they arrive.' },
              { step: '03', title: 'Enjoy the Ride', description: 'Our driver operates your vehicle safely. Track your trip, use in-app SOS, and rate your experience.' },
            ].map((item, index) => (
              <AnimatedSection key={item.step} delay={index * 0.1}>
                <motion.div
                  className="glass-elevated rounded-2xl p-8 space-y-4 h-full"
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <div className="text-5xl font-bold text-accent-burgundy/30">{item.step}</div>
                  <h3 className="text-2xl font-semibold text-text-primary">{item.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{item.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Everyday Scenarios
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Chauffit fits seamlessly into your daily life
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {scenarios.map((scenario, index) => (
              <AnimatedSection key={scenario.title} delay={index * 0.05}>
                <motion.div
                  className="glass rounded-xl p-6 text-center space-y-3 h-full"
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                  <div className="text-4xl">{scenario.icon}</div>
                  <h3 className="text-lg font-semibold text-text-primary">{scenario.title}</h3>
                  <p className="text-sm text-text-secondary">{scenario.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-text-primary">
                Safety is our priority
              </h2>
              <div className="space-y-6">
                {safetyFeatures.map((feature, index) => (
                  <AnimatedSection key={feature.title} delay={index * 0.1} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent-burgundy/20 flex items-center justify-center">
                      <svg className="w-6 h-6 text-accent-burgundy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-text-primary mb-2">{feature.title}</h3>
                      <p className="text-text-secondary">{feature.description}</p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="glass-elevated rounded-3xl p-12 space-y-6">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent-burgundy/20 to-transparent flex items-center justify-center">
                  <svg className="w-32 h-32 text-accent-burgundy/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-text-primary mb-2">Your Safety, Our Promise</h3>
                  <p className="text-text-secondary">Every driver is thoroughly vetted and continuously monitored to ensure your peace of mind.</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left" className="order-2 lg:order-1">
              <div className="glass-elevated rounded-3xl p-12 space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="glass rounded-2xl p-6 text-center">
                    <div className="text-4xl font-bold text-accent-burgundy mb-2">₹99</div>
                    <div className="text-sm text-text-secondary">One-Way Starting</div>
                  </div>
                  <div className="glass rounded-2xl p-6 text-center">
                    <div className="text-4xl font-bold text-accent-gold mb-2">₹199</div>
                    <div className="text-sm text-text-secondary">Hourly Starting</div>
                  </div>
                </div>
                <div className="space-y-4 text-text-secondary">
                  {[
                    'Transparent pricing with no hidden charges',
                    'Multiple payment options available',
                    'Pay only for the service you use',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-accent-burgundy flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection className="order-1 lg:order-2 space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-text-primary">
                Flexible hourly hire
              </h2>
              <div className="space-y-6 text-lg text-text-secondary">
                <p>
                  Need complete flexibility? Book a driver by the hour starting at just{' '}
                  <span className="text-text-primary font-semibold">₹199</span>.
                </p>
                <p>
                  Perfect for shopping trips, running errands, or exploring the city at your own pace. 
                  Make unlimited stops, visit multiple destinations, and enjoy round trips — all within your booked duration.
                </p>
                <div className="glass rounded-xl p-6 space-y-3">
                  <h3 className="text-xl font-semibold text-text-primary">Hourly Benefits</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-accent-burgundy">•</span> Unlimited stops during your booking
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-accent-burgundy">•</span> Multiple destinations, one booking
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-accent-burgundy">•</span> Perfect for round trips and errands
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-accent-burgundy">•</span> Complete control over your schedule
                    </li>
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-accent-burgundy/5 to-transparent">
        <div className="container-custom">
          <AnimatedSection className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary">
              Ready to experience the difference?
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Chauffit for safe, professional driving services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.a
                href="https://play.google.com/store/apps/details?id=com.chauffit"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-lg px-10"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                </svg>
                Download Now
              </motion.a>
              <div className="text-sm text-text-secondary">
                Available on Google Play & App Store
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}