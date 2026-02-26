import { useState } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import AnimatedSection from '../components/AnimatedSection';

const driverSchema = {
  '@context': 'https://schema.org',
  '@type': 'JobPosting',
  title: 'Professional Driver - Earn up to ₹40,000+ per month',
  description: 'Join Chauffit as a professional driver. Flexible hours, competitive earnings, and weekly payouts. No car required - we provide driver opportunities for customers own vehicles.',
  datePosted: '2026-01-01',
  validThrough: '2026-12-31',
  employmentType: 'FULL_TIME',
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
      minValue: 25000,
      maxValue: 40000,
      unitText: 'MONTH',
    },
  },
};

const content = {
  en: {
    badge: 'Join Our Driver Network',
    title: 'Earn up to',
    amount: '₹40,000+',
    period: 'per month',
    subtitle: 'as a Professional Driver',
    description: 'Partner with Chauffit and enjoy flexible hours, competitive earnings, and weekly payouts. No car required — drive customers in their own vehicles.',
    cta: 'Apply Now',
    benefits: [
      { title: 'Flexible Hours', description: 'Work when you want. Set your own schedule and availability.' },
      { title: 'Weekly Payouts', description: 'Get paid every week directly to your bank account.' },
      { title: 'No Vehicle Needed', description: 'You drive the customer\'s car. No investment required.' },
      { title: 'Training Provided', description: 'Free professional training and certification program.' },
    ],
    requirements: [
      'Valid driving license',
      'Minimum 2 years driving experience',
      'Clean driving record',
      'Smartphone with internet',
      'Good communication skills',
    ],
    howItWorks: [
      { step: '01', title: 'Apply Online', description: 'Fill out the simple application form with your details.' },
      { step: '02', title: 'Get Verified', description: 'Complete background check and document verification.' },
      { step: '03', title: 'Start Earning', description: 'Begin accepting ride requests and earn money.' },
    ],
    disclaimer: '*Earnings vary based on hours worked, location, and demand. Figures shown are estimated potential earnings and not guaranteed.',
  },
  hi: {
    badge: 'हमारे ड्राइवर नेटवर्क से जुड़ें',
    title: 'कमाएं',
    amount: '₹40,000+',
    period: 'प्रति माह',
    subtitle: 'प्रोफेशनल ड्राइवर के रूप में',
    description: 'Chauffit के साथ पार्टनर बनें और फ्लेक्सिबल घंटे, प्रतिस्पर्धी कमाई और साप्ताहिक भुगतान का आनंद लें। कार की जरूरत नहीं — ग्राहकों को उनकी अपनी गाड़ी में ले जाएं।',
    cta: 'अभी आवेदन करें',
    benefits: [
      { title: 'फ्लेक्सिबल घंटे', description: 'जब चाहें काम करें। अपना खुद का शेड्यूल और उपलब्धता सेट करें।' },
      { title: 'साप्ताहिक भुगतान', description: 'हर हफ्ते सीधे अपने बैंक खाते में भुगतान प्राप्त करें।' },
      { title: 'वाहन की जरूरत नहीं', description: 'आप ग्राहक की कार चलाते हैं। कोई निवेश जरूरी नहीं।' },
      { title: 'प्रशिक्षण प्रदान', description: 'मुफ्त प्रोफेशनल प्रशिक्षण और प्रमाणन कार्यक्रम।' },
    ],
    requirements: [
      'वैध ड्राइविंग लाइसेंस',
      'न्यूनतम 2 वर्ष का ड्राइविंग अनुभव',
      'साफ ड्राइविंग रिकॉर्ड',
      'इंटरनेट के साथ स्मार्टफोन',
      'अच्छी संचार कौशल',
    ],
    howItWorks: [
      { step: '01', title: 'ऑनलाइन आवेदन करें', description: 'अपनी जानकारी के साथ सरल आवेदन फॉर्म भरें।' },
      { step: '02', title: 'सत्यापित हों', description: 'बैकग्राउंड चेक और दस्तावेज़ सत्यापन पूरा करें।' },
      { step: '03', title: 'कमाई शुरू करें', description: 'राइड रिक्वेस्ट स्वीकार करना शुरू करें और पैसे कमाएं।' },
    ],
    disclaimer: '*कमाई काम के घंटों, स्थान और मांग के आधार पर भिन्न होती है। दिखाई गई आंकड़े अनुमानित संभावित कमाई हैं और गारंटीड नहीं हैं।',
  },
};

export default function DriverPage() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const t = content[lang];

  return (
    <>
      <SEO
        title="Become a Driver | Earn up to ₹40,000+ per month | Chauffit"
        description="Join Chauffit as a professional driver. Flexible hours, competitive earnings, and weekly payouts. No car required."
        url="https://www.chauffit.in/driver"
        schema={driverSchema}
      />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-burgundy/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="container-custom py-20">
          <div className="flex justify-end mb-8">
            <div className="glass rounded-full p-1 flex">
              <button
                onClick={() => setLang('en')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  lang === 'en' ? 'bg-accent-burgundy text-white' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLang('hi')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  lang === 'hi' ? 'bg-accent-burgundy text-white' : 'text-text-secondary hover:text-text-primary'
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
              <span className="text-gradient">{t.amount}</span>
              <br />
              <span className="text-text-secondary text-3xl md:text-4xl">{t.period}</span>
            </h1>

            <p className="text-2xl text-text-primary font-medium">{t.subtitle}</p>

            <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
              {t.description}
            </p>

            <motion.a
              href="https://play.google.com/store/apps/details?id=com.chauffit.driver"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg px-12 inline-flex"
              whileHover={{ scale: 1.02 }}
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
                  <div className="w-12 h-12 rounded-full bg-accent-burgundy/20 flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-accent-burgundy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  <div className="text-5xl font-bold text-accent-burgundy/30 mb-4">{step.step}</div>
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
                      <div className="w-8 h-8 rounded-full bg-accent-burgundy/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-accent-burgundy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                href="https://play.google.com/store/apps/details?id=com.chauffit.driver"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-lg px-12 inline-flex"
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