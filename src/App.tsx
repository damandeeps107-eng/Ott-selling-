import { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { Pricing } from './components/Pricing';
import { Features, Testimonials, FAQ, Footer } from './components/Sections';
import { Play } from 'lucide-react';

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-neon-purple/30 selection:text-white font-sans relative">
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'glass-panel-heavy py-4 border-b border-white/10' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center shadow-[0_0_20px_rgba(157,78,221,0.4)]">
              <Play className="w-5 h-5 text-white fill-white ml-0.5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
              StreamVerse
            </span>
          </div>
          <div className="hidden md:flex flex-1 justify-center items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#combo" className="hover:text-white transition-colors">Pricing</a>
            <a href="#why-us" className="hover:text-white transition-colors">Features</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <div>
            <a href="#combo" className="px-5 py-2.5 rounded-lg font-bold text-sm bg-white text-black hover:bg-gray-200 transition-colors">
              Get Started
            </a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Pricing />
        <Features />
        <Testimonials />
        <div id="faq">
          <FAQ />
        </div>
      </main>

      <Footer />
    </div>
  );
}
