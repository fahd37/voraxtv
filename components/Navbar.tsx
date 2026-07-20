
import React, { useState, useEffect } from 'react';
import { Menu, X, Monitor, Zap, ChevronRight, Smartphone } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    
    // Always update hash to trigger view changes if we're on a subpage
    if (window.location.hash.startsWith('#/blog/') || window.location.hash === '#legal' || window.location.hash === '#cgu') {
      window.location.hash = id === '#' ? '' : id;
      setIsOpen(false);
      return;
    }

    if (id === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', window.location.pathname);
      setIsOpen(false);
      return;
    }

    const element = document.querySelector(id);
    if (element) {
      const offset = 140; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      window.history.pushState(null, '', id);
      setIsOpen(false);
    } else {
      window.location.hash = id;
      setIsOpen(false);
    }
  };

  const navLinks = [
    { name: 'Accueil', href: '#' },
    { name: 'Tarifs', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  const tickerActions = [
    "PROFITEZ DE L'OFFRE PREMIUM MAINTENANT ⚡",
    "DÉBLOQUEZ +97 000 CHAÎNES AUJOURD'HUI 🚀",
    "VORAXTV : -50% SUR LE PACK 12 MOIS 🌍",
    "REJOIGNEZ LE MEILLEUR SERVICE IPTV MONDIAL ✅",
    "PROMO LIMITÉE : OBTENEZ LE PACK ELITE 💎"
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[100]">
      {/* INTENSIVE BUTTON TICKER */}
      <div className="bg-amber-400 text-slate-950 py-2.5 overflow-hidden border-b border-amber-500 shadow-lg">
        <div className="flex animate-infinite-scroll whitespace-nowrap items-center hover:pause">
          {[...tickerActions, ...tickerActions, ...tickerActions].map((text, i) => (
            <a 
              key={i} 
              href="#pricing"
              onClick={(e) => handleSmoothScroll(e, '#pricing')}
              className="mx-4 flex items-center gap-3 bg-slate-950 text-white px-5 py-1.5 rounded-full text-[11px] font-black uppercase tracking-tighter hover:bg-cyan-600 transition-all transform hover:scale-105 shadow-md"
            >
              <Zap size={12} fill="currentColor" /> {text}
            </a>
          ))}
        </div>
      </div>

      {/* MAIN NAV */}
      <nav className={`transition-all duration-500 ${scrolled ? 'bg-slate-950/98 backdrop-blur-xl py-3 shadow-2xl border-b border-white/5' : 'bg-slate-950/40 backdrop-blur-sm py-6'}`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="p-2 bg-cyan-500 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-cyan-500/20">
              <Monitor className="text-slate-950 w-6 h-6" />
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-2xl font-black tracking-tighter text-white">
                VORAX<span className="text-cyan-400">TV</span>
              </span>
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-500">IPTV Premium Mondiale</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="text-slate-400 hover:text-cyan-400 transition-all font-black text-[10px] uppercase tracking-[0.2em] relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-500 transition-all group-hover:w-full"></span>
              </a>
            ))}
            
            <a 
              href="#pricing" 
              onClick={(e) => handleSmoothScroll(e, '#pricing')}
              className="relative inline-flex items-center justify-center px-10 py-3.5 overflow-hidden font-black text-slate-950 transition-all duration-300 rounded-xl shadow-2xl group bg-white hover:bg-cyan-500 hover:text-white"
            >
              <span className="relative flex items-center gap-2 uppercase tracking-tighter text-xs">
                S'ABONNER
              </span>
              <span className="absolute inset-0 rounded-xl border-4 border-cyan-400/30 animate-[ping_3s_infinite] opacity-50"></span>
            </a>
          </div>

          <button 
            className="lg:hidden text-white p-2.5 bg-slate-900 rounded-xl border border-white/10" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-950 border-b border-white/10 py-10 px-8 flex flex-col gap-8 animate-in slide-in-from-top-10 duration-500 shadow-2xl h-screen overflow-y-auto pb-32">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="text-4xl font-black text-slate-300 hover:text-cyan-400 uppercase tracking-tighter flex justify-between items-center group"
            >
              {link.name}
              <ChevronRight size={28} className="text-slate-800 group-hover:text-cyan-500 transition-colors" />
            </a>
          ))}
          <a 
            href="#pricing" 
            onClick={(e) => handleSmoothScroll(e, '#pricing')}
            className="bg-cyan-500 text-slate-950 text-center py-6 rounded-2xl font-black text-2xl uppercase tracking-tighter shadow-2xl active:scale-95 flex items-center justify-center gap-4"
          >
            <Zap size={28} fill="currentColor" />
            S'ABONNER MAINTENANT
          </a>
        </div>
      )}
    </header>
  );
};
