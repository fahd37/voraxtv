import React from 'react';
import { ArrowRight, Calendar, User, Clock } from 'lucide-react';

export const ARTICLES = [
  {
    id: 1,
    title: "Comment installer et configurer un abonnement IPTV sur Smart TV Samsung & LG en 2026 ?",
    excerpt: "Guide complet étape par étape pour installer IBO Player, IPTV Smarters Pro, et configurer votre abonnement IPTV 4K sur votre télévision connectée.",
    category: "Tutoriels",
    author: "Marc D.",
    date: "15 Juin 2026",
    readTime: "5 min",
    image: "/blog-smart-tv.jpg",
    altText: "Téléviseur Smart TV affichant une interface de sélection d'applications de streaming",
    slug: "/blog/installer-iptv-smart-tv-samsung-lg"
  },
  {
    id: 2,
    title: "Le comparatif ultime : Quel est le meilleur lecteur IPTV en 2026 ?",
    excerpt: "Analyse approfondie des meilleures applications IPTV du marché : TiviMate vs IPTV Smarters vs IBO Player. Lequel choisir pour une expérience fluide ?",
    category: "Comparatifs",
    author: "Jean M.",
    date: "10 Juin 2026",
    readTime: "8 min",
    image: "/blog-iptv-player.jpg",
    altText: "Écran de télévision montrant le menu de navigation d'une application de chaînes en direct",
    slug: "/blog/meilleur-lecteur-iptv-2026"
  },
  {
    id: 3,
    title: "Pourquoi mon IPTV coupe ? 5 astuces pour supprimer les bugs et le buffering",
    excerpt: "Découvrez les causes principales des coupures sur votre service IPTV et comment les résoudre facilement grâce à notre guide d'optimisation réseau.",
    category: "Astuces techniques",
    author: "Sophie T.",
    date: "05 Juin 2026",
    readTime: "6 min",
    image: "/blog-router.jpg",
    altText: "Routeur Wi-Fi moderne avec câbles réseau pour une connexion Internet stable",
    slug: "/blog/resoudre-coupures-buffering-iptv"
  }
];

export const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-24 bg-slate-900 relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 font-black text-[10px] tracking-widest mb-6 uppercase">
            Centre de Ressources IPTV
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight uppercase italic">
            Notre <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Blog d'Experts</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base font-medium">
            Découvrez nos derniers tutoriels, guides d'installation et astuces pour tirer le meilleur parti de votre abonnement IPTV Premium.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <article 
              key={article.id}
              className="bg-slate-950 border border-white/5 rounded-3xl overflow-hidden group hover:border-cyan-500/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.altText}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width="800"
                  height="450"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-black text-cyan-400 uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-cyan-500" />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-cyan-500" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-lg md:text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-cyan-400 transition-colors">
                  <a href={`#${article.slug}`}>{article.title}</a>
                </h3>

                <p className="text-slate-400 text-sm mb-6 flex-grow line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-cyan-950 flex items-center justify-center border border-cyan-500/30">
                      <User className="w-4 h-4 text-cyan-500" />
                    </div>
                    <span className="text-xs font-bold text-slate-300">{article.author}</span>
                  </div>
                  
                  <a 
                    href={`#${article.slug}`}
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-cyan-500 hover:text-slate-950 text-white transition-all group/btn"
                    aria-label={`Lire l'article: ${article.title}`}
                  >
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#blog" onClick={(e) => e.preventDefault()} className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white/10 text-white font-black rounded-full hover:bg-white hover:text-slate-950 transition-all uppercase tracking-widest text-xs">
            Voir tous nos articles
          </a>
        </div>
      </div>
    </section>
  );
};
