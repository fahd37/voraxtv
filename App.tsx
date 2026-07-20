
import React, { useState, useEffect } from 'react';
import { 
  Tv, 
  Film, 
  Monitor, 
  ChevronRight,
  Zap,
  CheckCircle,
  Smartphone,
  CreditCard
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InfiniteCarousel } from './components/InfiniteCarousel';
import { Pricing } from './components/Pricing';
import { Benefits } from './components/Benefits';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Comparison } from './components/Comparison';
import { WhatsAppReviews } from './components/WhatsAppReviews';
import { PurchaseNotification } from './components/PurchaseNotification';
import { Blog } from './components/Blog';
import { ArticleView } from './components/ArticleView';
import { LegalView } from './components/LegalView';
import { MOVIES, SERIES, CHANNELS } from './constants';

const FlashBanner: React.FC = () => {
  return (
    <div className="bg-red-600 py-2 fixed top-0 left-0 right-0 z-[60] overflow-hidden">
      <div className="flex whitespace-nowrap">
        <div className="flex animate-[marquee_20s_linear_infinite] shrink-0">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-white text-[10px] md:text-xs font-black uppercase tracking-[0.3em] px-8">
              🚀 VENTE FLASH : -55% SUR TOUT LE SITE — DERNIÈRES HEURES — CODE: FLASH55 🚀
            </span>
          ))}
        </div>
        <div className="flex animate-[marquee_20s_linear_infinite] shrink-0">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-white text-[10px] md:text-xs font-black uppercase tracking-[0.3em] px-8">
              🚀 VENTE FLASH : -55% SUR TOUT LE SITE — DERNIÈRES HEURES — CODE: FLASH55 🚀
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setCurrentPath(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!currentPath.startsWith('#/blog/') && currentPath !== '#legal' && currentPath !== '#cgu') {
      setTimeout(() => {
        const id = currentPath || '#';
        if (id === '#') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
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
        }
      }, 100);
    }
  }, [currentPath]);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
    } else {
      window.location.hash = id;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-cyan-500/30">
      <FlashBanner />
      <Navbar />
      <PurchaseNotification />
      
      {currentPath.startsWith('#/blog/') ? (
        <ArticleView />
      ) : currentPath === '#legal' ? (
        <LegalView type="privacy" />
      ) : currentPath === '#cgu' ? (
        <LegalView type="terms" />
      ) : (
        <main className="flex-grow pt-8 md:pt-16">
          <Hero />

          {/* Channels Section */}
          <section id="channels" className="py-12 bg-slate-900 overflow-hidden border-t border-white/5">
          <div className="container mx-auto px-4 mb-10 text-center">
            <h2 className="text-5xl md:text-7xl font-black inline-flex items-center gap-4 tracking-tighter uppercase italic leading-none mb-4">
              97 000+ <span className="text-cyan-400">CHAÎNES</span>
            </h2>
            <p className="text-slate-400 mt-2 font-black uppercase tracking-[0.4em] text-xs">LE SEUL FOURNISSEUR AVEC ZÉRO COUPURES SUR LE SPORT LIVE (LDC, F1, UFC)</p>
          </div>
          <InfiniteCarousel items={CHANNELS} type="channel" direction="normal" />
        </section>

        {/* Dynamic VOD Showcase */}
        <section id="movies" className="py-12 bg-slate-950 overflow-hidden border-t border-white/5">
          <div className="container mx-auto px-4 mb-6 text-center lg:text-left">
            <h2 className="text-5xl md:text-7xl font-black flex items-center gap-4 tracking-tighter uppercase italic justify-center lg:justify-start">
              FILMS <span className="text-amber-500">EXCLUSIFS</span>
            </h2>
            <p className="text-slate-300 mt-2 font-black text-xl uppercase tracking-tighter italic">TOUT LE BOX-OFFICE 2024 & 2025 DISPONIBLE MAINTENANT EN 4K.</p>
          </div>
          <InfiniteCarousel items={MOVIES} direction="normal" />
        </section>

        <section id="series" className="py-12 bg-slate-900 overflow-hidden border-t border-white/5">
          <div className="container mx-auto px-4 mb-6 text-center lg:text-right">
            <h2 className="text-5xl md:text-7xl font-black flex items-center gap-4 tracking-tighter uppercase italic justify-center lg:justify-end">
              TOUTES LES <span className="text-cyan-400">SÉRIES</span>
            </h2>
            <p className="text-slate-300 mt-2 font-black text-xl uppercase tracking-tighter italic">ORIGINAUX NETFLIX, HBO, DISNEY+ ET AMAZON PRIME INCLUS.</p>
          </div>
          <InfiniteCarousel items={SERIES} direction="reverse" />
        </section>

        <Comparison />
        <Pricing />
        <WhatsAppReviews />
        <Benefits />

        {/* How it Works Section */}
        <section className="py-16 bg-slate-950 relative overflow-hidden">
           <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                 <h2 className="text-4xl md:text-5xl font-black uppercase italic mb-4">Comment <span className="text-cyan-400">S'Abonner ?</span></h2>
                 <p className="text-slate-400 text-lg font-medium">Un processus simple et rapide pour commencer votre streaming en quelques minutes.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                 <div className="relative p-8 bg-slate-900 rounded-[2.5rem] border border-white/5 group hover:border-cyan-500/30 transition-all text-center">
                    <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center text-slate-950 mx-auto mb-6 shadow-2xl shadow-cyan-500/20 group-hover:scale-110 transition-transform">
                       <CheckCircle size={32} strokeWidth={2.5} />
                    </div>
                    <h3 className="text-xl font-black uppercase italic mb-3">1. Choisissez Votre Pack</h3>
                    <p className="text-slate-400 font-medium text-sm">Sélectionnez le forfait qui correspond à vos besoins et à votre budget.</p>
                    <div className="absolute top-1/2 -right-5 hidden lg:block text-white/5"><ChevronRight size={40} /></div>
                 </div>

                 <div className="relative p-8 bg-slate-900 rounded-[2.5rem] border border-white/5 group hover:border-cyan-500/30 transition-all text-center">
                    <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center text-slate-950 mx-auto mb-6 shadow-2xl shadow-cyan-500/20 group-hover:scale-110 transition-transform">
                       <CreditCard size={32} strokeWidth={2.5} />
                    </div>
                    <h3 className="text-xl font-black uppercase italic mb-3">2. Paiement Facile</h3>
                    <p className="text-slate-400 font-medium text-sm">Remplissez le formulaire et payez en toute sécurité via PayPal ou Stripe. Confirmation instantanée.</p>
                    <div className="absolute top-1/2 -right-5 hidden lg:block text-white/5"><ChevronRight size={40} /></div>
                 </div>

                 <div className="relative p-8 bg-slate-900 rounded-[2.5rem] border border-white/5 group hover:border-cyan-500/30 transition-all text-center">
                    <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center text-slate-950 mx-auto mb-6 shadow-2xl shadow-cyan-500/20 group-hover:scale-110 transition-transform">
                       <Smartphone size={32} strokeWidth={2.5} />
                    </div>
                    <h3 className="text-xl font-black uppercase italic mb-3">3. Commencez à Regarder</h3>
                    <p className="text-slate-400 font-medium text-sm">Recevez vos accès par email en moins de 7 minutes et commencez à profiter immédiatement.</p>
                 </div>
              </div>
           </div>
        </section>

        <Testimonials />
        <Blog />
        <FAQ />
      </main>
      )}

      <Footer />

      {/* Floating Sticky CTA Mobile */}
      <div className="md:hidden fixed bottom-6 right-6 left-6 z-50">
        <a 
          href="#pricing"
          onClick={(e) => handleSmoothScroll(e, '#pricing')}
          className="flex items-center justify-center gap-3 w-full bg-cyan-500 text-slate-950 font-black py-4 rounded-xl shadow-[0_10px_40px_rgba(34,211,238,0.6)] active:scale-95 transition-all uppercase tracking-tighter text-lg border-2 border-cyan-400/50"
        >
          <Zap size={20} fill="currentColor" className="animate-pulse" />
          ACCÈS INSTANTANÉ
        </a>
      </div>
    </div>
  );
};

export default App;
