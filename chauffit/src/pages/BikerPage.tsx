import { useState } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import AnimatedSection from '../components/AnimatedSection';

const bikerSchema = {
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: 'Delivery Biker - Earn up to ₹25,000+ per month',
  description: 'Join Chauffit as a delivery biker. Flexible hours, competitive earnings, and weekly payouts. Use your own bike and start earning immediately.',
  datePosted: '2026-01-01',
  validThrough: '2026-12-31',
  employmentType: ['FULL_TIME', 'PART_TIME'],
  hiringOrganization: {
    '@type': 'Organization',
    name: 'Chauffit',
    sameAs: 'https://www.chauffit.in',
  },
  jobLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delhi NCR',
      addressCountry: 'IN',
    },
  },
  baseSalary: {
    '@type': 'MonetaryAmount',
    currency: 'INR',
    value: {
      '@type': 'QuantitativeValue',
      minValue: 15000,
      maxValue: 25000,
      unitText: 'MONTH',
    },
  },
};

const content = {
  en: {
    badge: 'Join Our Biker Network',
    title: 'Earn up to',
    amount: '₹25,000+',
    period: 'per month',
    subtitle: 'as a Delivery Biker',
    description: 'Partner with Chauffit for delivery services. Flexible hours, competitive per-delivery earnings, and weekly payouts. Use your own bike and start earning today.',
    cta: 'Apply Now',
    benefits: [
      { title: 'Flexible Schedule', description: 'Work full-time or part-time. You decide when to ride.' },
      { title: 'Weekly Payouts', description: 'Get paid every week directly to your bank account.' },
      { title: 'Low Investment', description: 'Just need your own bike and smartphone to get started.' },
      { title: 'Incentive Bonuses', description: 'Earn extra through peak-hour bonuses and incentives.' },
    ],
    requirements: [
      'Valid two-wheeler driving license',
      'Own motorcycle or scooter',
      'Smartphone with internet',
      'Age 18 or above',
      'Knowledge of local area',
    ],
    howItWorks: [
      { step: '01', title: 'Register Online', description: 'Fill out the quick registration form with your details.' },
      { step: '02', title: 'Complete Verification', description: 'Submit documents and complete background verification.' },
      { step: '03', title: 'Start Delivering', description: 'Accept delivery requests and start earning money.' },
    ],
    disclaimer: '*Earnings vary based on hours worked, deliveries completed, and demand. Figures shown are estimated potential earnings and not guaranteed.',
  },
  hi: {
    badge: 'हमारे बाइकर नेटवर्क से जुड़ें',
    title: 'कमाएं',
    amount: '₹25,000+',
    period: 'प्रति माह',
    subtitle: 'डिलीवरी बाइकर के रूप में',
    description: 'डिलीवरी सेवाओं के लिए Chauffit के साथ पार्टनर बनें। फ्लेक्सिबल घंटे, प्रतिस्पर्धी प्रति-डिलीवरी कमाई और साप्ताहिक भुगतान। अपनी खुद की बाइक का उपयोग करें और आज ही कमाई शुरू करें।',
    cta: 'अभी आवेदन करें',
    benefits: [
      { title: 'फ्लेक्सिबल शेड्यूल', description: 'फुल-टाइम या पार्ट-टाइम काम करें। आप तय करें कब राइड करना है।' },
      { title: 'साप्ताहिक भुगतान', description: 'हर हफ्ते सीधे अपने बैंक खाते में भुगतान प्राप्त करें।' },
      { title: 'कम निवेश', description: 'शुरू करने के लिए बस अपनी खुद की बाइक और स्मार्टफोन चाहिए।' },
      { title: 'इंसेंटिव बोनस', description: 'पीक-आवर बोनस और इंसेंटिव के माध्यम से अतिरिक्त कमाएं।' },
    ],
    requirements: [
      'वैध दोपहिया वाहन ड्राइविंग लाइसेंस',
      'अपनी मोटरसाइकिल या स्कूटर',
      'इंटरनेट के साथ स्मार्टफोन',
      '18 वर्ष या उससे अधिक आयु',
      'स्थानीय क्षेत्र की जानकारी',
    ],
    howItWorks: [
      { step: '01', title: 'ऑनलाइन रजिस्टर करें', description: 'अपनी जानकारी के साथ त्वरित रजिस्ट्रेशन फॉर्म भरें।' },
      { step: '02', title: 'सत्यापन पूरा करें', description: 'दस्तावेज़ जमा करें और बैकग्राउंड सत्यापन पूरा करें।' },
      { step: '03', title: 'डिलीवरी शुरू करें', description: 'डिलीवरी रिक्वेस्ट स्वीकार करें और पैसे कमाना शुरू करें।' },
    ],
    disclaimer: '*कमाई काम के घंटों, पूरी की गई डिलीवरी और मांग के आधार पर भिन्न होती है। दिखाई गई आंकड़े अनुमानित संभावित कमाई हैं और गारंटीड नहीं हैं।',
  },
};

export default function BikerPage() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const t = content[lang];

  return (
    <>
      <SEO
        title="Become a Biker | Earn up to ₹25,000+ per month | Chauffit"
        description="Join Chauffit as a delivery biker. Flexible hours, competitive earnings, and weekly payouts. Use your own bike."
        url="https://www.chauffit.in/biker"
        schema={bikerSchema}
      />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-gold/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="container-custom py-20">
          <div className="flex justify-end mb-8">
            <div className="glass rounded-full p-1 flex">
              <button
                onClick={() => setLang('en')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  lang === 'en' ? 'bg-accent-gold text-background' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLang('hi')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  lang === 'hi' ? 'bg-accent-gold text-background' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <div className="glass px-4 py-2 rounded-full text-sm text-text-secondary inline-block">
              {t.badge}
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-text-primary">{t.title}</span>
              <br />
              <span className="text-accent-gold">{t.amount}</span>
              <br />
              <span className="text-text-secondary text-3xl md:text-4xl">{t.period}</span>
            </h1>

            <p className="text-2xl text-text-primary font-medium">{t.subtitle}</p>

            <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
              {t.description}
            </p>

            <motion.a
              href="https://play.google.com/store/apps/details?id=com.chauffit.biker"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-12 py-4 bg-accent-gold hover:bg-accent-gold/90 text-background rounded-full font-medium transition-all duration-300 text-lg"
              style={{ boxShadow: '0 8px 32px rgba(189, 140, 94, 0.3)' }}
              whileHover={{ scale: 1.02, boxShadow: '0 12px 40px rgba(189, 140, 94, 0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              {t.cta}
            </motion.a>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.benefits.map((benefit, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  className="glass-elevated rounded-2xl p-6 h-full"
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <div className="w-12 h-12 rounded-full bg-accent-gold/20 flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-accent-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{benefit.title}</h3>
                  <p className="text-text-secondary">{benefit.description}</p>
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
              {lang === 'en' ? 'How to Get Started' : 'कैसे शुरू करें'}
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {t.howItWorks.map((step, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="glass rounded-2xl p-8 text-center h-full">
                  <div className="text-5xl font-bold text-accent-gold/30 mb-4">{step.step}</div>
                  <h3 className="text-2xl font-semibold text-text-primary mb-2">{step.title}</h3>
                  <p className="text-text-secondary">{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <AnimatedSection className="text-center mb-12">
              <h2 className="text-4xl font-bold text-text-primary mb-4">
                {lang === 'en' ? 'Requirements' : 'आवश्यकताएं'}
              </h2>
            </AnimatedSection>

            <AnimatedSection>
              <div className="glass-elevated rounded-2xl p-8">
                <ul className="space-y-4">
                  {t.requirements.map((req, index) => (
                    <li key={index} className="flex items-center gap-4 text-lg">
                      <div className="w-8 h-8 rounded-full bg-accent-gold/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-accent-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-text-primary">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection className="mt-12 text-center">
              <motion.a
                href="https://play.google.com/store/apps/details?id=com.chauffit.biker"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-12 py-4 bg-accent-gold hover:bg-accent-gold/90 text-background rounded-full font-medium transition-all duration-300 text-lg"
                style={{ boxShadow: '0 8px 32px rgba(189, 140, 94, 0.3)' }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {t.cta}
              </motion.a>
              <p className="text-xs text-text-secondary mt-6 max-w-xl mx-auto">
                {t.disclaimer}
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}