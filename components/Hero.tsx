
import React from 'react';
import { ShieldCheck, Zap, Headphones, ChevronRight, Sparkles, Tv, Monitor } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#pricing');
    if (element) {
      const offset = 140;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-12 pb-16 lg:pt-24 lg:pb-32 overflow-hidden bg-slate-950">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-cyan-500/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-amber-500/5 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/3"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 bg-red-600/20 px-4 py-2 rounded-full border border-red-600/30 animate-pulse">
               <span className="w-2 h-2 bg-red-600 rounded-full"></span>
               <span className="text-red-500 text-[10px] md:text-xs font-black uppercase tracking-widest">OFFRE FLASH : -50% VALABLE POUR LES 10 PROCHAINS CLIENTS</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter uppercase italic">
              <span className="text-white">VORAXTV : L'IPTV PREMIUM</span><br />
              <span className="text-cyan-400">STABLE & SANS COUPURES</span>
            </h1>

            <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Découvrez l'abonnement <span className="text-white font-black">Voraxtv IPTV</span>, le service numéro 1 en France et à l'international pour regarder +97 000 chaînes en direct et VOD en 4K UHD. Ne payez plus des centaines d'euros par mois : profitez du sport live (Ligue 1, LDC, UFC, F1) et du cinéma avec notre technologie Anti-Freeze exclusive.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a 
                href="#pricing"
                onClick={handleSmoothScroll}
                className="w-full sm:w-auto flex items-center justify-center gap-4 bg-cyan-500 hover:bg-white text-slate-950 font-black py-5 px-12 rounded-2xl text-2xl transition-all transform hover:scale-105 shadow-[0_20px_50px_-10px_rgba(34,211,238,0.5)] group relative overflow-hidden uppercase tracking-tighter"
              >
                <Zap size={28} fill="currentColor" className="animate-pulse" />
                DÉBLOQUER TOUT MAINTENANT
              </a>
              
               <div className="flex flex-col items-center lg:items-start">
                 <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                       {[1,2,3].map(i => (
                         <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-8 h-8 rounded-full border-2 border-slate-950" alt="Utilisateur satisfait Voraxtv" loading="lazy" width="32" height="32" />
                       ))}
                    </div>
                    <p className="text-[10px] text-white font-black uppercase tracking-widest">97 EN LIGNE</p>
                 </div>
                 <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">Installation express (2 min)</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/5 max-w-2xl mx-auto lg:mx-0">
               <div className="text-center lg:text-left">
                  <p className="text-xl font-black text-white">+15k</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Clients Heureux</p>
               </div>
               <div className="text-center lg:text-left">
                  <p className="text-xl font-black text-white">+97k</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Chaînes TV</p>
               </div>
               <div className="text-center lg:text-left">
                  <p className="text-xl font-black text-white">4K</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Qualité Image</p>
               </div>
               <div className="text-center lg:text-left">
                  <p className="text-xl font-black text-white">24h/7</p>
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Support WhatsApp</p>
               </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-2xl relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500 to-amber-500 rounded-[2rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <div className="relative bg-slate-900 rounded-[2rem] p-2 border border-white/10 shadow-2xl">
              <div className="relative rounded-[1.5rem] overflow-hidden">
                <img 
                  src="/hero-tv.webp" 
                  alt="Interface Voraxtv IPTV Premium affichée sur une Smart TV en 4K" 
                  className="w-full h-auto object-cover aspect-video shadow-inner"
                  width="1024"
                  height="636"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
