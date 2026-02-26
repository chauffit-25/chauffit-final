import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StickyDownloadCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setIsVisible(window.scrollY > heroHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden"
        >
          <a
            href="https://play.google.com/store/apps/details?id=com.chauffit"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm px-6 py-3 shadow-2xl"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.523 2.047a.5.5 0 0 0-.27.088L4.446 11.086a.75.75 0 0 0 0 1.178l12.806 8.951a.5.5 0 0 0 .777-.416V2.51a.5.5 0 0 0-.506-.463zM3.553 10.413L1.07 8.674a.75.75 0 0 0-1.07.678v5.296a.75.75 0 0 0 1.07.678l2.483-1.739V10.413z" />
            </svg>
            Download Now
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}