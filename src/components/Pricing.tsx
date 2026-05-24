import { motion, AnimatePresence } from 'motion/react';
import { Tv, Monitor, Smartphone, Crown, Zap, CheckCircle2, X, QrCode } from 'lucide-react';
import { ReactNode, useState } from 'react';

type Plan = {
  id: string;
  name: string;
  price: number;
  color: string;
  img?: string;
  custom?: ReactNode;
};

const plans: Plan[] = [
  { id: 'netflix', name: 'Netflix', price: 89, color: '#E50914', img: 'https://cdn.simpleicons.org/netflix/E50914' },
  { id: 'prime', name: 'Amazon Prime', price: 69, color: '#00A8E1', img: 'https://cdn.simpleicons.org/primevideo/00A8E1' },
  { id: 'sony', name: 'Sony LIV', price: 55, color: '#ffb400', custom: <span className="font-display font-bold italic tracking-wider text-[#ffb400]">SONY <span className="text-white">LIV</span></span> },
  { id: 'hotstar', name: 'Jio Hotstar', price: 59, color: '#0b66c2', custom: <span className="font-display font-extrabold tracking-tight text-[#0b66c2] text-lg leading-none">Jio<span className="text-[#10B825]">Hotstar</span></span> },
  { id: 'crunchyroll', name: 'Crunchyroll', price: 59, color: '#F47521', img: 'https://cdn.simpleicons.org/crunchyroll/F47521' },
  { id: 'aha', name: 'Aha', price: 59, color: '#ff4b2b', custom: <span className="font-display font-bold italic tracking-tighter text-[#ff4b2b] lowercase text-2xl leading-none">aha</span> },
  { id: 'spotify', name: 'Spotify Premium', price: 49, color: '#1DB954', img: 'https://cdn.simpleicons.org/spotify/1DB954' },
];

export const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState<{name: string, price: number} | null>(null);

  return (
    <section id="combo" className="py-24 px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-5xl font-bold mb-4"
          >
            Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-blue">Experience</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-400 font-sans text-lg max-w-2xl mx-auto"
          >
            Premium ad-free accounts delivered instantly to your email.
          </motion.p>
        </div>

        {/* Combo Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-5xl mx-auto mb-20 group"
        >
          {/* Animated glowing border backdrop */}
          <div className="absolute -inset-[2px] bg-gradient-to-r from-neon-purple via-neon-blue to-neon-purple rounded-3xl opacity-50 blur-md group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
          
          <div className="relative glass-panel-heavy rounded-[22px] p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-10 shine-effect">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-neon-blue text-xs font-bold uppercase tracking-widest mb-4">
                <Crown className="w-4 h-4" /> Best Value
              </div>
              <h3 className="font-display text-4xl sm:text-5xl font-bold text-white mb-2">All OTT Combo</h3>
              <p className="text-gray-400 text-lg mb-8">Ultimate entertainment package for the true bingers.</p>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'All 15+ OTTs Included', 'Full 4K UHD Quality',
                  'Instant Auto-Activation', 'Multi-Device Support',
                  '100% Private Accounts', '24/7 Priority Support'
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-200">
                    <CheckCircle2 className="w-5 h-5 text-neon-purple shrink-0" />
                    <span className="font-medium text-sm md:text-base">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-black/50 p-8 rounded-2xl border border-white/5 min-w-[300px] text-center flex flex-col items-center">
              <div className="text-gray-400 font-medium mb-2">Starting at</div>
              <div className="flex items-end justify-center gap-1 mb-2">
                <span className="text-5xl font-display font-bold">₹499</span>
                <span className="text-xl text-gray-400 mb-1">/ 6 Mo</span>
              </div>
              <div className="text-gray-500 text-sm mb-8">or ₹999 / Year (Save 35%)</div>
              
              <button 
                onClick={() => setSelectedPlan({ name: 'All OTT Combo (6 Mo)', price: 499 })}
                className="w-full block text-center py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-neon-purple to-neon-blue hover:shadow-[0_0_20px_rgba(157,78,221,0.5)] transition-all active:scale-95 duration-300 cursor-pointer"
              >
                Get Combo Package
              </button>
            </div>
          </div>
        </motion.div>

        {/* Individual OTT Cards Grid */}
        <div className="text-center mb-10">
          <h3 className="font-display text-2xl text-white font-bold">Single Subscriptions</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-panel rounded-2xl p-6 flex flex-col group shine-effect hover:border-white/20 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
              style={{
                boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.02), 0 10px 30px -10px ${plan.color}00`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `inset 0 0 0 1px rgba(255,255,255,0.05), 0 10px 40px -10px ${plan.color}30`;
                e.currentTarget.style.borderColor = `${plan.color}50`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `inset 0 0 0 1px rgba(255,255,255,0.02), 0 10px 30px -10px ${plan.color}00`;
                e.currentTarget.style.borderColor = `var(--color-glass-border)`;
              }}
            >
              {/* Card Header: Logo & Price */}
              <div className="flex items-center justify-between mb-8 z-10">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 shrink-0 shadow-lg">
                  {plan.img ? (
                    <img src={plan.img} alt={plan.name} className="w-7 h-7 object-contain drop-shadow-md" />
                  ) : (
                    plan.custom
                  )}
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Monthly</div>
                  <div className="text-2xl font-display font-bold text-white">₹{plan.price}</div>
                </div>
              </div>

              {/* Plan Specs */}
              <div className="flex-1 space-y-4 mb-8 z-10 text-sm">
                <div className="flex items-center gap-2 text-gray-300 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: plan.color }} />
                  {plan.name} Official
                </div>
                <div className="flex items-center justify-between text-gray-400">
                  <div className="flex items-center gap-2 bg-white/5 px-2 py-1 rounded text-xs select-none">
                    <Tv className="w-3.5 h-3.5" /> 4K Ultra HD
                  </div>
                  <div className="flex items-center gap-1.5 opacity-70">
                    <Monitor className="w-4 h-4" />
                    <Smartphone className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Action */}
              <button 
                onClick={() => setSelectedPlan({ name: plan.name, price: plan.price })}
                className="w-full block text-center py-3 rounded-xl font-bold bg-white/5 text-white border border-white/10 group-hover:bg-white group-hover:text-black transition-colors duration-300 z-10 relative cursor-pointer"
              >
                Buy Now
              </button>

              {/* Background ambient glow based on brand color */}
              <div 
                className="absolute -bottom-10 -right-10 w-32 h-32 blur-[50px] opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                style={{ backgroundColor: plan.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f0f0f] border border-white/10 p-6 md:p-8 rounded-3xl w-full max-w-md relative shadow-[0_0_50px_rgba(157,78,221,0.2)]"
            >
              <button 
                onClick={() => setSelectedPlan(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="text-center mb-6 mt-2">
                <h3 className="font-display font-bold text-2xl text-white mb-1">Complete Payment</h3>
                <p className="text-gray-400">Scan to pay for {selectedPlan.name}</p>
              </div>

              <div className="glass-panel p-6 rounded-2xl flex flex-col items-center mb-6">
                <div className="bg-white p-2 rounded-xl mb-4">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`upi://pay?pa=daman76269&pn=StreamVerse Premium&am=${selectedPlan.price}&cu=INR`)}`} 
                    alt="UPI QR Code" 
                    className="w-40 h-40"
                  />
                </div>
                <div className="text-3xl font-display font-bold text-white mb-3">₹{selectedPlan.price}</div>
                <div className="flex items-center gap-2 text-sm text-gray-300 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                  <span className="text-gray-400">UPI ID:</span> 
                  <span className="font-mono font-bold text-neon-blue">daman76269</span>
                </div>
              </div>

              <a 
                href={`upi://pay?pa=daman76269&pn=StreamVerse%20Premium&am=${selectedPlan.price}&cu=INR`}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold bg-gradient-to-r from-neon-purple to-neon-blue text-white hover:scale-[1.02] transition-transform active:scale-95"
              >
                <QrCode className="w-5 h-5"/> Open UPI App
              </a>
              <p className="text-xs text-center text-gray-500 mt-4 leading-relaxed">
                After payment, share a screenshot with our support team on Telegram to get your account instantly.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
