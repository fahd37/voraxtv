
import React from 'react';
import { MessageCircle, Star, ThumbsUp } from 'lucide-react';

const REVIEWS = [
  { src: "/review-1.webp", alt: "Avis client positif sur WhatsApp concernant la qualité 4K sans coupure" },
  { src: "/review-2.webp", alt: "Capture d'écran de conversation WhatsApp d'un client satisfait du service client Voraxtv" },
  { src: "/review-3.webp", alt: "Témoignage client validant la facilité d'installation de l'IPTV" },
  { src: "/review-1.webp", alt: "Avis client WhatsApp pour le service IPTV Voraxtv" },
  { src: "/review-2.webp", alt: "Avis positif d'un utilisateur régulier de l'application" }
];

export const WhatsAppReviews: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-4 mb-16 text-center">
        <div className="inline-flex items-center gap-3 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full mb-6">
          <MessageCircle className="text-green-500" size={18} />
          <span className="text-green-500 text-xs font-black uppercase tracking-widest">+4 500 AVIS CLIENTS VÉRIFIÉS SUR WHATSAPP</span>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4 text-white">
          NOS CLIENTS <span className="text-green-500">FONT NOTRE PUB.</span>
        </h2>
        <p className="text-slate-400 text-lg font-bold max-w-2xl mx-auto">
          Rejoignez des milliers d'utilisateurs satisfaits qui ont déjà abandonné leurs abonnements hors de prix.
        </p>

        <div className="flex items-center justify-center gap-2 mt-8">
           {[1,2,3,4,5].map(i => <Star key={i} size={20} className="text-amber-500 fill-amber-500" />)}
           <span className="text-white font-black ml-2 text-xl italic">4.9/5</span>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Gradients to mask edges */}
        <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent z-10 pointer-events-none"></div>

        <div className="flex gap-6 animate-infinite-scroll hover:pause px-4">
          {[...REVIEWS, ...REVIEWS].map((review, idx) => (
            <div 
              key={idx} 
              className="flex-shrink-0 w-[240px] md:w-[320px] aspect-[9/16] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group transition-all duration-500 hover:border-green-500/50 hover:shadow-green-500/10"
            >
              <img 
                src={review.src} 
                alt={review.alt} 
                className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center group hover:bg-white/[0.07] transition-all">
             <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center text-green-500 mx-auto mb-6 group-hover:scale-110 transition-transform">
                <ThumbsUp size={24} />
             </div>
             <h4 className="text-white font-black uppercase text-sm mb-2">Support VIP 24/7</h4>
             <p className="text-slate-500 text-xs font-bold uppercase tracking-tight">Une question ? Un problème ? On vous répond en moins de 5 minutes sur WhatsApp.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center group hover:bg-white/[0.07] transition-all">
             <div className="w-12 h-12 bg-cyan-500/20 rounded-2xl flex items-center justify-center text-cyan-500 mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Star size={24} />
             </div>
             <h4 className="text-white font-black uppercase text-sm mb-2">99.9% De Stabilité</h4>
             <p className="text-slate-500 text-xs font-bold uppercase tracking-tight">Nos serveurs haute performance garantissent une expérience sans lag 365j/an.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center group hover:bg-white/[0.07] transition-all">
             <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center text-red-500 mx-auto mb-6 group-hover:scale-110 transition-transform">
                <MessageCircle size={24} />
             </div>
             <h4 className="text-white font-black uppercase text-sm mb-2">Activation Immédiate</h4>
             <p className="text-slate-500 text-xs font-bold uppercase tracking-tight">Commandez, recevez, regardez. Le processus est entièrement automatisé.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
