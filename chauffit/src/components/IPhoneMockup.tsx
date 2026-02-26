import { motion } from 'framer-motion';

export default function IPhoneMockup() {
  return (
    <div className="relative perspective-1000">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative preserve-3d"
        style={{ transform: 'rotateY(-8deg)' }}
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <div className="relative w-[280px] md:w-[320px] mx-auto">
            <div className="absolute -inset-20 bg-accent-burgundy/20 blur-[100px] rounded-full animate-glow" />
            
            <div className="relative bg-[#1c1c1c] rounded-[3rem] p-3 shadow-2xl border border-[#333]">
              <div className="bg-background rounded-[2.5rem] overflow-hidden">
                <div className="relative aspect-[9/19.5]">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#1c1c1c] rounded-b-3xl z-10" />
                  
                  <div className="relative w-full h-full bg-gradient-to-br from-background to-surface p-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="text-[10px] text-text-secondary font-medium">9:41</div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 px-2 py-0.5 bg-red-600/20 rounded-full">
                            <svg className="w-3 h-3 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                            </svg>
                            <span className="text-[8px] text-red-400 font-semibold">SOS</span>
                          </div>
                        </div>
                      </div>

                      <div className="glass rounded-xl p-3 space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-accent-burgundy/20 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-accent-burgundy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-text-primary truncate">Rajesh Kumar</div>
                            <div className="text-[10px] text-text-secondary">DL 4C AB 1234</div>
                          </div>
                          <div className="flex items-center gap-0.5 text-accent-gold">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="text-[10px] font-medium">4.8</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-[9px] text-green-400">Verified</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[9px] text-green-400">On the way</span>
                          </div>
                        </div>
                      </div>

                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-surface-elevated">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent-burgundy/10 to-transparent" />
                        <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 200 150">
                          <defs>
                            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#720c17" />
                              <stop offset="100%" stopColor="#bd8c5e" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M 20 120 Q 50 80, 80 90 T 120 70 T 180 30"
                            stroke="url(#routeGradient)"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray="0 0"
                          />
                          <circle cx="20" cy="120" r="6" fill="#720c17" />
                          <circle cx="20" cy="120" r="10" fill="#720c17" fillOpacity="0.3" />
                          <circle cx="180" cy="30" r="6" fill="#bd8c5e" />
                          <circle cx="180" cy="30" r="10" fill="#bd8c5e" fillOpacity="0.3" />
                          
                          <motion.circle
                            cx="0"
                            cy="0"
                            r="4"
                            fill="#ffffff"
                            animate={{
                              cx: [20, 50, 80, 120, 180],
                              cy: [120, 80, 90, 70, 30],
                            }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                          />
                        </svg>
                        
                        <div className="absolute inset-x-0 bottom-0 p-2">
                          <div className="glass-elevated rounded-lg p-2">
                            <div className="text-[10px] font-medium text-text-primary">Arriving in 5 min</div>
                            <div className="text-[8px] text-text-secondary">2.3 km away</div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="glass rounded-lg p-2 text-center">
                          <div className="text-sm font-semibold text-text-primary">₹199</div>
                          <div className="text-[8px] text-text-secondary">Trip Fare</div>
                        </div>
                        <div className="glass rounded-lg p-2 text-center">
                          <div className="text-sm font-semibold text-text-primary">45 min</div>
                          <div className="text-[8px] text-text-secondary">Duration</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button className="flex-1 bg-surface-elevated rounded-lg py-2 text-[10px] text-text-secondary">
                          Call Driver
                        </button>
                        <button className="flex-1 bg-accent-burgundy rounded-lg py-2 text-[10px] text-white font-medium">
                          Share Trip
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}