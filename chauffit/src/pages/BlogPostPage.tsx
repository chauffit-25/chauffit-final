import type { JSX } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import AnimatedSection from '../components/AnimatedSection';
import { getBlogPost, getRelatedPosts } from '../data/blogPosts';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;
  const relatedPosts = slug ? getRelatedPosts(slug) : [];

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Chauffit',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.chauffit.in/logo.png',
      },
    },
    datePublished: post.publishedDate,
    dateModified: post.modifiedDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.chauffit.in/blog/${post.slug}`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.chauffit.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://www.chauffit.in/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://www.chauffit.in/blog/${post.slug}`,
      },
    ],
  };

  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: JSX.Element[] = [];
    let inList = false;
    let listItems: string[] = [];
    let inTable = false;
    let tableRows: string[][] = [];
    let tableHeader: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="list-disc list-inside space-y-2 text-text-secondary mb-6">
            {listItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
        listItems = [];
      }
      inList = false;
    };

    const flushTable = () => {
      if (tableRows.length > 0) {
        elements.push(
          <div key={`table-${elements.length}`} className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {tableHeader.map((cell, i) => (
                    <th key={i} className="text-left py-3 px-4 text-text-primary font-semibold">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr key={i} className="border-b border-border/50">
                    {row.map((cell, j) => (
                      <td key={j} className="py-3 px-4 text-text-secondary">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
        tableHeader = [];
      }
      inTable = false;
    };

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();

      if (trimmedLine.startsWith('|') && trimmedLine.endsWith('|')) {
        const cells = trimmedLine.split('|').filter(Boolean).map((c) => c.trim());
        if (cells.every((c) => /^[-:]+$/.test(c))) {
          return;
        }
        if (!inTable) {
          flushList();
          inTable = true;
          tableHeader = cells;
        } else {
          tableRows.push(cells);
        }
        return;
      } else if (inTable) {
        flushTable();
      }

      if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
        if (!inList) {
          inList = true;
        }
        listItems.push(trimmedLine.substring(2));
        return;
      } else if (inList) {
        flushList();
      }

      if (trimmedLine.startsWith('# ')) {
        elements.push(
          <h1 key={index} className="text-4xl md:text-5xl font-bold text-text-primary mb-8 mt-4">
            {trimmedLine.substring(2)}
          </h1>
        );
      } else if (trimmedLine.startsWith('## ')) {
        elements.push(
          <h2 key={index} className="text-2xl md:text-3xl font-bold text-text-primary mb-4 mt-10">
            {trimmedLine.substring(3)}
          </h2>
        );
      } else if (trimmedLine.startsWith('### ')) {
        elements.push(
          <h3 key={index} className="text-xl md:text-2xl font-semibold text-text-primary mb-3 mt-8">
            {trimmedLine.substring(4)}
          </h3>
        );
      } else if (trimmedLine.startsWith('**Q:')) {
        elements.push(
          <p key={index} className="text-text-primary font-semibold mt-6 mb-2">
            {trimmedLine.replace(/\*\*/g, '')}
          </p>
        );
      } else if (trimmedLine.startsWith('*') && trimmedLine.endsWith('*') && !trimmedLine.startsWith('**')) {
        elements.push(
          <blockquote key={index} className="border-l-4 border-accent-burgundy pl-4 italic text-text-secondary my-6">
            {trimmedLine.slice(1, -1)}
          </blockquote>
        );
      } else if (trimmedLine === '') {
        // Skip empty lines
      } else {
        const formattedText = trimmedLine
          .replace(/\*\*(.*?)\*\*/g, '<strong class="text-text-primary">$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
        elements.push(
          <p
            key={index}
            className="text-text-secondary leading-relaxed mb-4"
            dangerouslySetInnerHTML={{ __html: formattedText }}
          />
        );
      }
    });

    flushList();
    flushTable();

    return elements;
  };

  return (
    <>
      <SEO
        title={post.metaTitle}
        description={post.metaDescription}
        url={`https://www.chauffit.in/blog/${post.slug}`}
        keywords={post.tags.join(', ')}
        type="article"
        author={post.author}
        publishedTime={post.publishedDate}
        modifiedTime={post.modifiedDate}
        schema={articleSchema}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article className="pt-32 pb-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <nav className="flex items-center gap-2 text-sm text-text-secondary mb-8">
              <Link to="/" className="hover:text-text-primary transition-colors">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-text-primary transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-text-primary truncate">{post.title}</span>
            </nav>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm px-3 py-1 bg-accent-burgundy/20 text-accent-burgundy rounded-full">
                {post.category}
              </span>
              <span className="text-sm text-text-secondary">{post.readTime} read</span>
            </div>

            <div className="flex items-center gap-4 text-sm text-text-secondary mb-8">
              <span>By {post.author}</span>
              <span>•</span>
              <span>
                {new Date(post.publishedDate).toLocaleDateString('en-IN', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>

            <div className="prose prose-lg prose-invert max-w-none">
              {renderContent(post.content)}
            </div>

            <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-border">
              {post.tags.map((tag) => (
                <span key={tag} className="text-sm px-3 py-1 glass rounded-full text-text-secondary">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </article>

      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <AnimatedSection className="glass-elevated rounded-3xl p-8 md:p-12 text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              Ready to try Chauffit?
            </h2>
            <p className="text-text-secondary mb-6">
              Download the app now and book your first professional driver. Starting at just ₹99.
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

      {relatedPosts.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <AnimatedSection className="mb-8">
              <h2 className="text-2xl font-bold text-text-primary">Related Articles</h2>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost, index) => (
                <AnimatedSection key={relatedPost.slug} delay={index * 0.1}>
                  <Link to={`/blog/${relatedPost.slug}`}>
                    <motion.article
                      className="glass rounded-2xl p-6 h-full"
                      whileHover={{ y: -8, transition: { duration: 0.3 } }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs px-2 py-1 bg-accent-burgundy/20 text-accent-burgundy rounded-full">
                          {relatedPost.category}
                        </span>
                        <span className="text-xs text-text-secondary">{relatedPost.readTime}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-sm text-text-secondary line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                    </motion.article>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}