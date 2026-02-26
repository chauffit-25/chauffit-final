import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import AnimatedSection from '../components/AnimatedSection';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us | Chauffit - Professional Drivers on Demand"
        description="Learn about Chauffit's mission to provide safe, reliable, and professional driver services in Delhi NCR. Our story, values, and commitment to excellence."
        url="https://www.chauffit.in/about"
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
              About Chauffit
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed">
              Redefining personal transportation in Delhi NCR with professional, 
              verified drivers who operate your own vehicle.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-16">
            <AnimatedSection>
              <div className="glass-elevated rounded-3xl p-8 md:p-12">
                <h2 className="text-3xl font-bold text-text-primary mb-6">Our Mission</h2>
                <p className="text-lg text-text-secondary leading-relaxed">
                  At Chauffit, we believe that everyone deserves access to safe, reliable, 
                  and professional driving services. Our mission is to transform personal 
                  transportation by connecting vehicle owners with thoroughly vetted, 
                  professionally trained drivers — making travel stress-free, productive, 
                  and enjoyable.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">Our Values</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Safety First',
                    description: 'Every driver undergoes comprehensive background checks, license verification, and professional training.',
                  },
                  {
                    title: 'Reliability',
                    description: 'Available 24/7, we ensure a driver is always ready when you need one, anywhere in Delhi NCR.',
                  },
                  {
                    title: 'Excellence',
                    description: 'We maintain the highest standards of service quality through continuous training and feedback.',
                  },
                ].map((value, index) => (
                  <motion.div
                    key={value.title}
                    className="glass rounded-2xl p-6 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    <h3 className="text-xl font-semibold text-text-primary mb-3">{value.title}</h3>
                    <p className="text-text-secondary">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="glass-elevated rounded-3xl p-8 md:p-12">
                <h2 className="text-3xl font-bold text-text-primary mb-6">Why We're Different</h2>
                <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
                  <p>
                    Unlike traditional cab services, Chauffit provides professional drivers 
                    to operate <strong className="text-text-primary">your own vehicle</strong>. 
                    This means you travel in the comfort of your own car, with your own music, 
                    your own space, and complete control over your journey.
                  </p>
                  <p>
                    Our drivers are not just skilled behind the wheel — they're trained 
                    professionals who understand the importance of punctuality, safety, 
                    and customer service. Every interaction is designed to be seamless, 
                    respectful, and professional.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="text-center">
                <h2 className="text-3xl font-bold text-text-primary mb-4">Join the Movement</h2>
                <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
                  Whether you're a customer looking for reliable driver services or a 
                  professional driver seeking flexible income opportunities, Chauffit 
                  welcomes you to be part of our growing community.
                </p>
                <motion.a
                  href="https://play.google.com/store/apps/details?id=com.chauffit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Download the App
                </motion.a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}