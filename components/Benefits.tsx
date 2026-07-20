
import React from 'react';
import { Monitor, Zap, Tv, ShieldCheck, Globe, CheckCircle } from 'lucide-react';

export const Benefits: React.FC = () => {
  const features = [
    {
      icon: <Tv className="text-cyan-400" />,
      title: "TOUTES LES CHAÎNES DU MONDE",
      desc: "Accédez à +97 000 chaînes Premium : France (TF1, Canal+, BeIN, RMC), Belgique, Suisse, Canada, USA et Afrique. Tout est débloqué."
    },
    {
      icon: <Globe className="text-amber-400" />,
      title: "CINÉMA ILLIMITÉ (VOD)",
      desc: "Netflix, Disney+, Prime Video, HBO Max et Paramount+ réunis au même endroit. +170 000 Films et Séries en 4K Ultra HD."
    },
    {
      icon: <Monitor className="text-cyan-400" />,
      title: "ZÉRO LATENCE (ANTI-FREEZE)",
      desc: "Dites stop aux coupures pendant les matchs. Nos serveurs 10Gbps garantissent une stabilité absolue, même en 4K UHD."
    },
    {
      icon: <Zap className="text-amber-400" />,
      title: "ACTIVATION EN 2 MINUTES",
      desc: "Recevez vos accès instantanément après commande. Installation ultra-simple sur Smart TV, Firestick, iPhone, Android et PC."
    }
  ];

  return (
    <section className="py-24 bg-slate-900 border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase italic">LA TECHNOLOGIE <span className="text-cyan-400">NUMÉRO 1</span></h2>
          <p className="text-slate-400 text-lg font-bold">
            Nous ne sommes pas un fournisseur IPTV ordinaire. Nous sommes le <span className="text-white">standard de l'industrie</span> pour la performance et la fiabilité.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-slate-950 p-6 rounded-2xl border border-white/5 hover:border-cyan-500/40 transition-all duration-500 group relative">
              <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center mb-4 border border-white/10 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors uppercase italic">{f.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Content Details */}
        <div className="mt-12 grid lg:grid-cols-2 gap-6">
           <div className="bg-slate-950 p-8 rounded-[2rem] border border-white/5">
              <h3 className="text-xl font-black mb-4 uppercase italic text-white">Sports en Direct & PPV</h3>
              <p className="text-slate-400 mb-6 text-sm font-medium">
                 Ne manquez jamais un combat ou un match. Nous fournissons tous les événements PPV majeurs, y compris l'UFC, la Boxe et la MMA.
              </p>
              <ul className="space-y-2">
                 <li className="flex items-center gap-3 text-[10px] font-bold text-slate-300 uppercase"><CheckCircle size={12} className="text-green-500" /> Ligue 1, Canal+ & BeIN Sports</li>
                 <li className="flex items-center gap-3 text-[10px] font-bold text-slate-300 uppercase"><CheckCircle size={12} className="text-green-500" /> Champions League & Premier League</li>
                 <li className="flex items-center gap-3 text-[10px] font-bold text-slate-300 uppercase"><CheckCircle size={12} className="text-green-500" /> F1, NBA, Top 14 & Roland Garros</li>
              </ul>
           </div>
           <div className="bg-slate-950 p-8 rounded-[2rem] border border-white/5">
              <h3 className="text-xl font-black mb-4 uppercase italic text-white">Compatibilité Totale</h3>
              <p className="text-slate-400 mb-6 text-sm font-medium">
                 L'abonnement Voraxtv IPTV fonctionne parfaitement sur tous vos appareils préférés. Installez simplement votre application IPTV préférée.
              </p>
              <div className="grid grid-cols-2 gap-3">
                 <div className="bg-slate-900 p-3 rounded-xl border border-white/5 flex flex-col items-center gap-1">
                    <Monitor size={18} className="text-cyan-400" />
                    <span className="text-[9px] font-black uppercase text-slate-300">Smart TV / PC</span>
                 </div>
                 <div className="bg-slate-900 p-3 rounded-xl border border-white/5 flex flex-col items-center gap-1">
                    <Zap size={18} className="text-amber-500" />
                    <span className="text-[9px] font-black uppercase text-slate-300">Firestick / Apple TV</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
