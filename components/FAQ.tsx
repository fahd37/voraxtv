
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Quels appareils sont compatibles avec l'IPTV Voraxtv ?",
      a: "L'abonnement Voraxtv IPTV est 100% compatible avec tous les terminaux : Smart TV (Samsung, LG, Sony, Philips), Box Android (Nvidia Shield, Xiaomi Box), Apple TV, Firestick Amazon, smartphones (iOS, Android), tablettes, ainsi que vos ordinateurs (Windows, macOS) via VLC ou des applications dédiées."
    },
    {
      q: "Y a-t-il des risques de coupures ou de buffering ?",
      a: "Non. Grâce à l'infrastructure serveur exclusive de Voraxtv et à notre technologie Anti-Freeze 5.0, vous profitez de vos événements en direct (matchs de football, UFC, F1) et de vos films 4K sans aucune interruption ni baisse de débit. Une connexion stable de 8 Mbps ou plus est recommandée."
    },
    {
      q: "Comment se déroule la livraison de mon abonnement Voraxtv ?",
      a: "La livraison et l'activation de votre abonnement Voraxtv sont entièrement automatisées. Dès que votre commande est finalisée, vos accès Xtream Codes et vos liens M3U vous sont envoyés par e-mail en moins de 1 à 7 minutes, accompagnés de guides d'installation clairs pour tous vos appareils."
    },
    {
      q: "Puis-je regarder Voraxtv sur plusieurs écrans simultanément ?",
      a: "Oui, tout à fait. Les offres Voraxtv DUO et TRIO sont spécifiquement conçues pour vous permettre de regarder vos programmes favoris sur 2 ou 3 écrans en même temps, sans aucune restriction géographique."
    },
    {
      q: "Quelles applications de lecture recommandez-vous ?",
      a: "Voraxtv fonctionne parfaitement avec toutes les applications leaders du marché. Nous recommandons particulièrement IBO Player, TiviMate Premium, IPTV Smarters Pro, ou XCIPTV. Notre équipe d'assistance WhatsApp vous guidera pas-à-pas pour la configuration initiale si besoin."
    },
    {
      q: "Y a-t-il un engagement ou un contrat avec Voraxtv ?",
      a: "Aucun engagement ni frais caché. Votre abonnement Voraxtv IPTV expire à la fin de la période choisie (6 ou 12 mois) et aucun renouvellement n'est automatique. C'est vous qui décidez si vous souhaitez continuer."
    }
  ];

  return (
    <section id="faq" className="py-16 bg-slate-950">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-black uppercase italic mb-4">Questions Fréquemment <span className="text-cyan-400">Posées.</span></h2>
          <p className="text-slate-400 text-sm font-medium">Tout ce que vous devez savoir sur votre futur abonnement.</p>
        </div>
        
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/5 bg-slate-900 rounded-2xl overflow-hidden transition-all duration-300 hover:border-cyan-500/20">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left transition-colors"
              >
                <span className="font-black text-base pr-6 uppercase tracking-tighter italic">{faq.q}</span>
                {openIndex === i ? <ChevronUp className="text-cyan-400 shrink-0" size={18} /> : <ChevronDown className="text-slate-500 shrink-0" size={18} />}
              </button>
              {openIndex === i && (
                <div className="px-6 pb-6 text-slate-400 text-sm font-medium leading-relaxed animate-in slide-in-from-top-2 duration-300">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 bg-cyan-500 p-6 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl shadow-cyan-500/20">
           <div className="text-center md:text-left">
              <h3 className="text-xl font-black text-slate-950 uppercase italic mb-0.5">UNE QUESTION ?</h3>
              <p className="text-slate-900 font-bold text-sm">Réponse immédiate sur WhatsApp.</p>
           </div>
           <a href="https://api.whatsapp.com/send/?phone=32460226324" target="_blank" rel="noopener noreferrer" className="bg-slate-950 text-white px-8 py-3 rounded-xl font-black uppercase tracking-tighter flex items-center gap-2 hover:scale-105 transition-transform shadow-xl text-sm">
              <MessageCircle size={20} fill="currentColor" />
              CONTACTEZ-NOUS
           </a>
        </div>
      </div>
    </section>
  );
};
