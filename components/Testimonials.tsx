
import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Jean-Pierre R.",
      location: "Paris, France",
      text: "C'est le seul service qui ne lag pas pendant les heures de pointe. La qualité 4K pour le sport est absolument époustouflante !",
      rating: 5,
      role: "Client depuis 2 ans"
    },
    {
      name: "Sabrina J.",
      location: "Lyon, France",
      text: "La bibliothèque VOD est énorme. Pas besoin d'abonnements Netflix ou Disney+ séparés, tout est ici.",
      rating: 5,
      role: "Utilisatrice multi-écrans"
    },
    {
      name: "David M.",
      location: "Bruxelles, Belgique",
      text: "Un support WhatsApp incroyable. J'avais une question d'installation et ils ont répondu en 2 minutes un dimanche soir.",
      rating: 5,
      role: "Fan de sports en direct"
    },
    {
      name: "Sofiane K.",
      location: "Marseille, France",
      text: "Enfin un service IPTV qui tient ses promesses. La stabilité à 99,9% est réelle. Meilleure expérience à ce jour !",
      rating: 5,
      role: "Membre Premium"
    },
    {
      name: "Hélène S.",
      location: "Genève, Suisse",
      text: "J'étais sceptique au début, mais Voraxtv m'a fait changer d'avis. L'interface est fluide et le choix des chaînes est imbattable.",
      rating: 5,
      role: "Passionnée de cinéma"
    },
    {
      name: "Luc W.",
      location: "Montréal, Canada",
      text: "Regarder la Ligue des Champions en 4K sans aucun buffering change tout. Voraxtv vaut chaque centime.",
      rating: 5,
      role: "Fanatique de sport"
    }
  ];

  return (
    <section className="py-16 bg-slate-900 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-black mb-2 uppercase italic tracking-tighter">Ils ont sauté le <span className="text-cyan-400">pas.</span></h2>
            <p className="text-slate-400 text-base font-medium">Rejoignez plus de 15 000 utilisateurs satisfaits dans le monde.</p>
          </div>
          <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-white/5">
            <div className="text-right">
              <p className="font-bold text-xl">4.9/5</p>
              <p className="text-[9px] text-slate-500 uppercase font-black tracking-tighter">Score de Confiance</p>
            </div>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-amber-400 text-amber-400" />)}
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-slate-950 p-8 rounded-[2rem] border border-white/5 relative group hover:border-cyan-500/30 transition-all duration-300">
              <Quote className="absolute top-6 right-6 text-white/5 group-hover:text-cyan-500/10 transition-colors" size={40} />
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, si) => (
                  <Star key={si} size={12} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 text-base italic mb-6 leading-relaxed relative z-10">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-amber-500 flex items-center justify-center font-bold text-slate-950 text-sm">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="font-black text-white text-sm">{r.name}</p>
                  <p className="text-[9px] text-cyan-400 font-bold uppercase tracking-widest">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
