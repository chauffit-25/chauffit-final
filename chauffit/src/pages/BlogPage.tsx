import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import AnimatedSection from '../components/AnimatedSection';
import { blogPosts } from '../data/blogPosts';

export default function BlogPage() {
  const customerPosts = blogPosts.filter(
    (post) => post.targetAudience === 'Potential Customers' || 
              post.targetAudience === 'Nightlife Users' || 
              post.targetAudience === 'Professionals' ||
              post.targetAudience === 'Families'
  );

  const careerPosts = blogPosts.filter(
    (post) => post.targetAudience === 'Potential Drivers' || post.targetAudience === 'Potential Bikers'
  );

  return (
    <>
      <SEO
        title="Blog | Chauffit - Driver on Demand Insights"
        description="Expert insights on hiring drivers in Delhi NCR, safe travel tips, and career opportunities. Read the latest from Chauffit."
        url="https://www.chauffit.in/blog"
        keywords="driver on demand blog, hire driver tips, Delhi NCR driver, safe driving, driver jobs"
      />

      <section className="pt-32 pb-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-4">
              Chauffit Blog
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Insights, guides, and tips for safe, convenient travel in Delhi NCR
            </p>
          </motion.div>

          <div className="mb-16">
            <AnimatedSection>
              <h2 className="text-2xl font-bold text-text-primary mb-8">For Customers</h2>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {customerPosts.map((post, index) => (
                <AnimatedSection key={post.slug} delay={index * 0.05}>
                  <Link to={`/blog/${post.slug}`}>
                    <motion.article
                      className="glass rounded-2xl p-6 h-full flex flex-col"
                      whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs px-2 py-1 bg-accent-burgundy/20 text-accent-burgundy rounded-full">
                          {post.category}
                        </span>
                        <span className="text-xs text-text-secondary">{post.readTime} read</span>
                      </div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-text-secondary mb-4 line-clamp-3 flex-grow">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>{post.author}</span>
                        <span>{new Date(post.publishedDate).toLocaleDateString('en-IN', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}</span>
                      </div>
                    </motion.article>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>

          <div>
            <AnimatedSection>
              <h2 className="text-2xl font-bold text-text-primary mb-8">Career Opportunities</h2>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careerPosts.map((post, index) => (
                <AnimatedSection key={post.slug} delay={index * 0.05}>
                  <Link to={`/blog/${post.slug}`}>
                    <motion.article
                      className="glass rounded-2xl p-6 h-full flex flex-col"
                      whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs px-2 py-1 bg-accent-gold/20 text-accent-gold rounded-full">
                          {post.category}
                        </span>
                        <span className="text-xs text-text-secondary">{post.readTime} read</span>
                      </div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-text-secondary mb-4 line-clamp-3 flex-grow">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>{post.author}</span>
                        <span>{new Date(post.publishedDate).toLocaleDateString('en-IN', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}</span>
                      </div>
                    </motion.article>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-accent-burgundy/5 to-transparent">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Ready to experience Chauffit?
            </h2>
            <p className="text-text-secondary mb-8">
              Download the app and book your first driver today.
            </p>
            <motion.a
              href="https://play.google.com/store/apps/details?id=com.chauffit"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Download Now
            </motion.a>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}