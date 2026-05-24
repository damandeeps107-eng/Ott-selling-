import { motion } from 'motion/react';
import { ShieldCheck, Zap, Sparkles } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Cinematic Glows */}
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-neon-purple/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[35vw] h-[35vw] bg-neon-blue/20 blur-[130px] rounded-full mix-blend-screen pointer-events-none" />

      {/* Floating Particles/Elements effect (simplified with CSS & motion) */}
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-color-dodge pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/10 mb-8"
        >
          <Sparkles className="w-4 h-4 text-neon-blue" />
          <span className="text-sm font-medium tracking-wide text-white/80">
            India's #1 Premium OTT Provider
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl"
        >
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Unlock Every <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-blue text-glow">Premium</span> OTT Subscription
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 font-sans max-w-2xl mb-10 flex flex-wrap justify-center gap-x-4 gap-y-2"
        >
          <span className="flex items-center gap-2"><Zap className="w-5 h-5 text-neon-purple"/> Instant 4K Access</span>
          <span className="hidden md:inline">•</span>
          <span className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-neon-blue"/> Premium Accounts</span>
          <span className="hidden md:inline">•</span>
          <span>Trusted Service</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a href="#combo" className="relative group overflow-hidden rounded-xl bg-white text-black px-8 py-4 font-semibold text-lg transition-transform hover:scale-105 active:scale-95">
            <span className="relative z-10 flex items-center gap-2">View All Plans <Zap className="w-5 h-5"/></span>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a href="#why-us" className="rounded-xl glass-panel text-white px-8 py-4 font-semibold text-lg transition-all hover:bg-white/10 hover:border-white/20">
            Why Choose Us
          </a>
        </motion.div>

        {/* Floating Logos Decorative Element */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1, delay: 0.6 }}
          className="absolute -z-10 w-full max-w-5xl h-full top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        >
          <img src="https://cdn.simpleicons.org/netflix/E50914" alt="" className="absolute top-[20%] left-[5%] w-12 h-12 opacity-30 animate-float drop-shadow-[0_0_15px_#E50914]" style={{ animationDelay: '0s' }} />
          <img src="https://cdn.simpleicons.org/primevideo/00A8E1" alt="" className="absolute top-[60%] left-[10%] w-14 h-14 opacity-30 animate-float drop-shadow-[0_0_15px_#00A8E1]" style={{ animationDelay: '1s' }} />
          <img src="https://cdn.simpleicons.org/spotify/1DB954" alt="" className="absolute top-[15%] right-[5%] w-10 h-10 opacity-30 animate-float drop-shadow-[0_0_15px_#1DB954]" style={{ animationDelay: '2s' }} />
          <img src="https://cdn.simpleicons.org/crunchyroll/F47521" alt="" className="absolute top-[70%] right-[8%] w-12 h-12 opacity-30 animate-float drop-shadow-[0_0_15px_#F47521]" style={{ animationDelay: '1.5s' }} />
        </motion.div>
      </div>
    </section>
  );
};
