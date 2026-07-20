
import React from 'react';
import { Monitor, ShieldCheck, Zap, Mail, MessageCircle, ChevronRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();

    // Always update hash to trigger view changes if we're on a subpage
    if (window.location.hash.startsWith('#/blog/') || window.location.hash === '#legal' || window.location.hash === '#cgu') {
      window.location.hash = id === '#' ? '' : id;
      return;
    }

    if (id === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', window.location.pathname);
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
    } else {
      window.location.hash = id;
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050B14] pt-24 border-t border-white/5 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand & About (Col span 4) */}
          <div className="lg:col-span-4 space-y-8">
            <a href="#" onClick={(e) => handleSmoothScroll(e, '#')} className="flex items-center gap-3 group inline-flex">
              <div className="p-2.5 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
                <Monitor className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter text-white leading-none">
                  VORAX<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">TV</span>
                </span>
                <span className="text-[9px] font-black text-slate-400 tracking-[0.2em] uppercase mt-1">
                  IPTV Premium Mondiale
                </span>
              </div>
            </a>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-md font-medium">
              Voraxtv est le leader incontesté du divertissement streaming premium. Nous garantissons une infrastructure CDN décentralisée pour une stabilité 4K sans faille en France, Belgique, Canada et à l'international.
            </p>

            <div className="space-y-4">
              <p className="text-xs font-bold text-white uppercase tracking-wider">Paiement 100% Sécurisé</p>
              <div className="flex flex-wrap gap-3">
                <div className="bg-white/5 border border-white/10 rounded-lg p-2.5 flex items-center justify-center hover:bg-white/10 transition-colors h-10 w-16">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Payer avec Stripe sur Voraxtv" className="max-h-full max-w-full opacity-70 hover:opacity-100 transition-opacity" loading="lazy" />
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-2.5 flex items-center justify-center hover:bg-white/10 transition-colors h-10 w-16">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Abonnement IPTV avec PayPal" className="max-h-full max-w-full opacity-70 hover:opacity-100 transition-opacity" loading="lazy" />
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-2.5 flex items-center justify-center hover:bg-white/10 transition-colors h-10 w-16">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa accepté" className="max-h-full max-w-full opacity-70 hover:opacity-100 transition-opacity" loading="lazy" />
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-2.5 flex items-center justify-center hover:bg-white/10 transition-colors h-10 w-16">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard acceptée" className="max-h-full max-w-full opacity-70 hover:opacity-100 transition-opacity" loading="lazy" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links (Col span 2) */}
          <div className="lg:col-span-2 lg:col-start-6 space-y-6">
            <h4 className="text-white font-black text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: "Accueil", href: "#" },
                { name: "Tarifs & Packs", href: "#pricing" },
                { name: "Chaînes & VOD", href: "#channels" },
                { name: "Blog IPTV", href: "#blog" },
                { name: "Questions Fréquentes", href: "#faq" },
              ].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="text-slate-400 hover:text-cyan-400 text-sm font-medium transition-colors inline-flex items-center group"
                  >
                    <ChevronRight className="w-3 h-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all text-cyan-500" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Compatibility (Col span 2) */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-white font-black text-sm uppercase tracking-wider">Compatibilité</h4>
            <ul className="space-y-3">
              {["Smart TV (Samsung, LG)", "Android TV & Box", "Apple TV & iOS", "Amazon Firestick", "Mag & Formuler", "PC & Mac"].map((item, idx) => (
                <li key={idx}>
                  <span className="text-slate-400 text-sm font-medium inline-flex items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50 mr-2"></div>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Support (Col span 3) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-white font-black text-sm uppercase tracking-wider">Support Client</h4>
            <p className="text-slate-400 text-sm font-medium">Notre équipe technique est disponible 7j/7 pour vous assister dans l'installation et l'utilisation.</p>
            
            <div className="space-y-3">
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-xl hover:bg-green-500/20 transition-colors group">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-green-400 text-xs font-bold uppercase tracking-wider">WhatsApp Support</div>
                  <div className="text-white text-sm font-semibold">Assistance en 5 minutes</div>
                </div>
              </a>
              
              <a href="mailto:contact@voraxtv.com" className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">Email Contact</div>
                  <div className="text-white text-sm font-semibold">contact@voraxtv.com</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* SEO Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {["Voraxtv", "IPTV Premium", "Abonnement Voraxtv", "Voraxtv Avis", "IPTV France", "IPTV 4K", "Meilleur IPTV 2026"].map((tag, i) => (
             <span key={i} className="text-[10px] font-medium text-slate-600 border border-white/5 px-3 py-1 rounded-full">{tag}</span>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs font-medium">
            &copy; {currentYear} <span className="text-white font-bold">Voraxtv.com</span>. Tous droits réservés.
          </p>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-cyan-500 text-xs font-bold uppercase tracking-widest">
              <ShieldCheck size={14} /> 100% Sécurisé
            </div>
            <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-widest">
              <Zap size={14} /> Serveurs 4K Anti-Freeze
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
            <a href="#legal" onClick={(e) => handleSmoothScroll(e, '#legal')} className="hover:text-white transition-colors">Politique de confidentialité</a>
            <span className="text-slate-700">|</span>
            <a href="#cgu" onClick={(e) => handleSmoothScroll(e, '#cgu')} className="hover:text-white transition-colors">Conditions Générales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

