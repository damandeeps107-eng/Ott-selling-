import { motion } from 'motion/react';
import { useState } from 'react';
import { Zap, ShieldCheck, Clock, HeadphonesIcon, ChevronDown, Send } from 'lucide-react';

export const Features = () => {
  const features = [
    { icon: <Zap />, title: "Instant Delivery", desc: "Credentials mailed immediately after payment." },
    { icon: <ShieldCheck />, title: "Secure Payment", desc: "100% safe transactions via UPI & Cards." },
    { icon: <HeadphonesIcon />, title: "24/7 Support", desc: "Always online to resolve your queries." },
    { icon: <Clock />, title: "Fast Activation", desc: "No wait times, dive straight into streaming." }
  ];

  return (
    <section id="why-us" className="py-20 px-6 lg:px-8 relative z-10 bg-black/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Why Choose <span className="text-neon-purple text-glow">StreamVerse</span></h2>
          <p className="text-gray-400">The most reliable premium account provider.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 rounded-2xl flex flex-col items-center text-center group hover:border- neon-blue/30 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-neon-blue/10 group-hover:text-neon-blue transition-colors text-gray-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const reviews = [
    { name: "Rahul S.", review: "Been using the All OTT Combo for 4 months. Seamless 4K experience on my TV without any buffering or account drops.", img: "https://i.pravatar.cc/150?u=1" },
    { name: "Priya M.", review: "Instant delivery! I bought Netflix, and the details were in my inbox within seconds. Highly reliable.", img: "https://i.pravatar.cc/150?u=2" },
    { name: "Vikram K.", review: "Best pricing for SonyLIV and Prime. Their support team on Telegram is super responsive.", img: "https://i.pravatar.cc/150?u=3" },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 relative z-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-16">Trusted by <span className="text-neon-blue text-glow">50,000+</span> Users</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-panel p-8 rounded-3xl relative"
            >
              <div className="flex items-center gap-4 mb-6">
                <img src={r.img} alt={r.name} className="w-12 h-12 rounded-full border border-white/20" />
                <div>
                  <div className="font-bold text-white font-display">{r.name}</div>
                  <div className="text-xs text-neon-purple uppercase font-bold tracking-wider">Verified Buyer</div>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">"{r.review}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FAQ = () => {
  const faqs = [
    { q: "How long does delivery take?", a: "Delivery is fully automated. You will receive the account credentials on your registered email immediately after successful payment." },
    { q: "Are these my personal accounts?", a: "We provide high-quality shared premium screens and private profiles depending on the plan you select. All guarantee 4K UHD ad-free viewing." },
    { q: "Which devices are supported?", a: "Our accounts work seamlessly across Smart TVs, Android/iOS devices, Laptops, Firesticks, and Tablets." },
    { q: "What if an account stops working?", a: "We offer an absolute warranty for the entire duration of your subscription. Simply contact support for a free instant replacement." },
  ];

  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 px-6 lg:px-8 max-w-3xl mx-auto relative z-10">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="glass-panel border border-white/5 rounded-2xl overflow-hidden transition-all duration-300">
            <button 
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between p-6 text-left"
            >
              <span className="font-bold font-display text-lg tracking-tight">{faq.q}</span>
              <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
            </button>
            <div 
              className={`overflow-hidden transition-all duration-300 ease-in-out ${open === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <p className="p-6 pt-0 text-gray-400 text-sm leading-relaxed">{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-black pt-16 pb-8 overflow-hidden z-10">
      {/* Decorative Glow Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
        <div className="text-center md:text-left">
          <div className="font-display text-2xl font-bold tracking-tight text-white mb-2">
            StreamVerse <span className="text-neon-blue">Premium</span>
          </div>
          <p className="text-gray-500 text-sm max-w-xs">
            Elevating your digital entertainment with ultra HD, uninterrupted experiences.
          </p>
        </div>

        <a 
          href="#"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0088cc]/10 text-[#0088cc] border border-[#0088cc]/30 hover:bg-[#0088cc] hover:text-white transition-colors duration-300 font-bold tracking-wide"
        >
          <Send className="w-5 h-5" />
          Join Telegram Channel
        </a>
      </div>

      <div className="text-center text-xs text-gray-600 font-medium">
        &copy; {new Date().getFullYear()} StreamVerse Premium. All OTT logos are properties of their respective owners.
      </div>
    </footer>
  );
};
