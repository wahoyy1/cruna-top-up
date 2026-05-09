/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Search, 
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  CreditCard,
  Wallet,
  Smartphone
} from 'lucide-react';

// --- Types ---

interface Game {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
}

// --- Mock Data ---

const POPULAR_GAMES: Game[] = [
  { id: 'mlbb', name: 'Mobile Legends', category: 'MOBA', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop', description: 'Fast-paced 5v5 MOBA action.' },
  { id: 'ff', name: 'Free Fire', category: 'Battle Royale', image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=2070&auto=format&fit=crop', description: 'Survival shooter experience.' },
  { id: 'pubg', name: 'PUBG Mobile', category: 'Battle Royale', image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=2070&auto=format&fit=crop', description: 'The original battle royale.' },
  { id: 'genshin', name: 'Genshin Impact', category: 'RPG', image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=1974&auto=format&fit=crop', description: 'Open-world adventure RPG.' },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-black text-white font-sans selection:bg-brand-cyan selection:text-black">
      {/* --- Navigation --- */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'glass-morphism py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-cyan rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(0,245,255,0.4)]">
              <Zap className="text-black fill-current" size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tighter uppercase italic">
              Nexus<span className="text-brand-cyan">Charge</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/70">
            {['Games', 'Pricing', 'Promotions', 'Support'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-brand-cyan transition-colors">
                {item}
              </a>
            ))}
            <button className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-brand-cyan transition-all transform hover:scale-105">
              Top Up Now
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* --- Mobile Menu --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-black/95 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-bold italic uppercase">
              {['Games', 'Pricing', 'Promotions', 'Support'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="hover:text-brand-cyan">
                  {item}
                </a>
              ))}
              <button className="w-full bg-brand-cyan text-black py-4 rounded-xl mt-4">
                Top Up Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* --- Hero Section --- */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-brand-violet/20 blur-[120px] rounded-full -z-10" />
          
          <div className="container mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-bold uppercase tracking-widest mb-6">
                <Zap size={14} className="fill-current" />
                Instant Delivery Guaranteed
              </div>
              <h1 className="text-5xl md:text-8xl font-black italic uppercase leading-none tracking-tight mb-8">
                Unleash Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-violet">
                  Gaming Power
                </span>
              </h1>
              <p className="text-white/60 max-w-2xl mx-auto text-lg md:text-xl mb-10">
                The fastest, most secure way to top up your favorite games. 
                Trusted by 2M+ gamers worldwide.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto bg-brand-cyan text-black px-10 py-5 rounded-2xl font-black uppercase text-lg hover:shadow-[0_0_30px_rgba(0,245,255,0.3)] transition-all transform hover:-translate-y-1">
                  Start Top Up
                </button>
                <button className="w-full sm:w-auto bg-white/5 border border-white/10 px-10 py-5 rounded-2xl font-black uppercase text-lg hover:bg-white/10 transition-all">
                  View Promotions
                </button>
              </div>
            </motion.div>

            {/* Trust Signals */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-20 pt-10 border-t border-white/5 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all"
            >
              <div className="flex items-center gap-2 text-sm"><CreditCard size={20} /><span>Visa / Master</span></div>
              <div className="flex items-center gap-2 text-sm"><Smartphone size={20} /><span>E-Wallets</span></div>
              <div className="flex items-center gap-2 text-sm"><ShieldCheck size={20} /><span>SSL Secured</span></div>
            </motion.div>
          </div>
        </section>

        {/* --- Featured Games --- */}
        <section id="games" className="py-20 bg-brand-muted/30">
          <div className="container mx-auto px-6">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tight">
                  Hot <span className="text-brand-cyan">Games</span>
                </h2>
                <p className="text-white/50 mt-2">Pick your battleground and power up.</p>
              </div>
              <button className="hidden md:flex items-center gap-2 text-brand-cyan font-bold uppercase tracking-widest text-sm group">
                Browse All Games <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {POPULAR_GAMES.map((game, index) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative h-[400px] rounded-3xl overflow-hidden neon-border cursor-pointer"
                >
                  <img 
                    src={game.image} 
                    alt={game.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-6">
                    <div className="text-brand-cyan text-xs font-bold uppercase tracking-widest mb-1">
                      {game.category}
                    </div>
                    <h3 className="text-2xl font-black italic uppercase leading-none mb-2">
                      {game.name}
                    </h3>
                    <p className="text-white/60 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {game.description}
                    </p>
                    <button className="mt-4 w-full bg-white text-black py-3 rounded-xl font-bold uppercase text-sm translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      Select Game
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Benefits --- */}
        <section className="py-24 border-y border-white/5">
          <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12">
            {[
              { icon: <Zap className="text-brand-cyan" />, title: 'Lightning Fast', desc: 'Automatic delivery within 60 seconds of payment confirmation.' },
              { icon: <ShieldCheck className="text-brand-violet" />, title: '100% Secure', desc: 'Enterprise-grade encryption and official game partnerships.' },
              { icon: <TrendingUp className="text-brand-cyan" />, title: 'Best Prices', desc: 'Enjoy exclusive discounts and loyalty rewards every day.' }
            ].map((benefit, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-bold uppercase italic mb-3">{benefit.title}</h4>
                <p className="text-white/50">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* --- CTA Section --- */}
        <section className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="bg-gradient-to-br from-brand-violet/20 to-brand-cyan/20 border border-white/10 rounded-[40px] p-8 md:p-20 text-center relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-cyan/20 blur-[100px] rounded-full" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-violet/20 blur-[100px] rounded-full" />
              
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-none mb-8">
                  Ready to Carry <br className="hidden md:block" /> Your Team?
                </h2>
                <p className="text-white/70 max-w-xl mx-auto mb-10 text-lg">
                  Join 2M+ gamers who trust NexusCharge for their daily top-ups. 
                  Level up your experience now.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button className="bg-brand-cyan text-black px-12 py-5 rounded-2xl font-black uppercase text-lg">
                    Check Promotions
                  </button>
                  <button className="bg-white/10 backdrop-blur-xl border border-white/20 px-12 py-5 rounded-2xl font-black uppercase text-lg">
                    Join Community
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-brand-black pt-20 pb-10 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-cyan rounded flex items-center justify-center">
                  <Zap className="text-black fill-current" size={18} />
                </div>
                <span className="text-xl font-bold tracking-tighter uppercase italic">
                  NexusCharge
                </span>
              </div>
              <p className="text-white/40 max-w-sm mb-8">
                The ultimate gaming utility platform. Secure, instant, and official top-up services for your favorite global titles.
              </p>
              <div className="flex gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:border-brand-cyan transition-colors cursor-pointer">
                    <Gamepad2 size={18} className="text-white/60" />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-bold uppercase italic mb-6">Explore</h5>
              <ul className="text-white/40 space-y-4 text-sm font-medium uppercase tracking-widest">
                <li><a href="#" className="hover:text-brand-cyan">All Games</a></li>
                <li><a href="#" className="hover:text-brand-cyan">Promotions</a></li>
                <li><a href="#" className="hover:text-brand-cyan">Pricing</a></li>
                <li><a href="#" className="hover:text-brand-cyan">Referral Program</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold uppercase italic mb-6">Support</h5>
              <ul className="text-white/40 space-y-4 text-sm font-medium uppercase tracking-widest">
                <li><a href="#" className="hover:text-brand-cyan">Help Center</a></li>
                <li><a href="#" className="hover:text-brand-cyan">WhatsApp</a></li>
                <li><a href="#" className="hover:text-brand-cyan">Refund Policy</a></li>
                <li><a href="#" className="hover:text-brand-cyan">Contact Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4 text-white/30 text-xs font-bold uppercase tracking-widest">
            <p>© 2024 NexusCharge. All rights reserved.</p>
            <div className="flex gap-8">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Support */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:scale-110 transition-transform z-40">
        <MessageCircle className="text-white fill-current" size={32} />
      </button>
    </div>
  );
}
