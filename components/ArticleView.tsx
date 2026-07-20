import React, { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, User, Clock, ChevronRight } from 'lucide-react';
import { ARTICLES } from './Blog';

export const ArticleView: React.FC = () => {
  const [slug, setSlug] = useState<string>('');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setSlug(hash);
      window.scrollTo(0, 0);
    };

    handleHashChange(); // Initial load
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (!slug.startsWith('/blog/')) {
    return null; // Not an article path
  }

  const article = ARTICLES.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white px-4">
        <h1 className="text-4xl font-black mb-4 uppercase">Article introuvable</h1>
        <p className="text-slate-400 mb-8">Cet article n'existe pas ou a été déplacé.</p>
        <a href="#" className="px-6 py-3 bg-cyan-600 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-cyan-500 transition-colors">
          Retour à l'accueil
        </a>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-slate-950 pb-24">
      {/* Article Header with Parallax effect */}
      <div className="relative h-[60vh] min-h-[400px] flex items-end pb-16">
        <div className="absolute inset-0 z-0">
          <img 
            src={article.image} 
            alt={article.altText} 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <a href="#" className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-bold text-sm uppercase tracking-wider mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour à l'accueil
          </a>

          <div className="flex items-center gap-3 text-xs font-black text-cyan-400 uppercase tracking-widest mb-4">
            <span>Blog</span>
            <ChevronRight className="w-3 h-3 text-slate-500" />
            <span>{article.category}</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-8">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-slate-300 text-sm font-medium">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
                <User className="w-4 h-4 text-cyan-400" />
              </div>
              <span>{article.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>{article.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>{article.readTime} de lecture</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="container mx-auto px-4 max-w-4xl mt-12 relative z-20">
        <div className="bg-slate-900 border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="text-slate-300 space-y-6">
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-medium mb-10 italic border-l-4 border-cyan-500 pl-6">
              {article.excerpt}
            </p>

            {article.id === 1 && (
              <>
                <h2 className="text-2xl font-bold text-white mt-12 mb-4">L'importance d'une bonne configuration IPTV</h2>
                <p className="leading-relaxed">Pour profiter pleinement de votre <strong>abonnement IPTV 4K</strong> sur votre Smart TV (Samsung ou LG), le choix de l'application et sa configuration sont essentiels. Une mauvaise configuration peut entraîner du buffering et des coupures, même avec une excellente connexion internet.</p>
                
                <h3 className="text-xl font-bold text-white mt-8 mb-3">1. Installer IBO Player (Recommandé)</h3>
                <p className="leading-relaxed">IBO Player est actuellement l'une des applications les plus stables pour les téléviseurs connectés récents.</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Allez dans le store de votre Smart TV (Smart Hub pour Samsung, LG Content Store pour LG).</li>
                  <li>Recherchez "IBO Player" et installez l'application.</li>
                  <li>Ouvrez l'application pour obtenir votre <strong>Device MAC</strong> et <strong>Device Key</strong>.</li>
                  <li>Rendez-vous sur le site officiel de l'application pour lier votre playlist M3U fournie par Voraxtv.</li>
                </ul>

                <h3 className="text-xl font-bold text-white mt-8 mb-3">2. Alternative : IPTV Smarters Pro</h3>
                <p className="leading-relaxed">Si IBO Player n'est pas disponible, IPTV Smarters Pro reste une excellente alternative gratuite.</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Téléchargez "IPTV Smarters Pro" via le store de votre TV.</li>
                  <li>Sélectionnez "Connexion avec l'API Xtream Codes".</li>
                  <li>Entrez les identifiants fournis lors de votre commande (Nom, Utilisateur, Mot de passe, et URL du serveur).</li>
                </ul>

                <div className="p-6 bg-cyan-950/30 border border-cyan-500/20 rounded-xl my-8">
                  <h4 className="text-cyan-400 font-bold m-0 mb-2">Conseil d'Expert Voraxtv</h4>
                  <p className="m-0 text-sm">Privilégiez toujours une connexion par câble Ethernet plutôt qu'en Wi-Fi pour garantir une stabilité parfaite sur les flux 4K et FHD.</p>
                </div>
              </>
            )}

            {article.id === 2 && (
              <>
                <h2 className="text-2xl font-bold text-white mt-12 mb-4">Pourquoi le choix du lecteur IPTV est crucial ?</h2>
                <p className="leading-relaxed">Avoir le <strong>meilleur abonnement IPTV</strong> ne suffit pas si votre application de lecture n'est pas optimisée. Voici notre comparatif des 3 meilleurs lecteurs du marché en 2026 pour exploiter le potentiel de Voraxtv.</p>
                
                <h3 className="text-xl font-bold text-white mt-8 mb-3">1. TiviMate : Le Roi d'Android TV</h3>
                <p className="leading-relaxed">Exclusif aux appareils Android (Nvidia Shield, Chromecast, Box Android), TiviMate est considéré comme la référence absolue.</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li><strong>Interface :</strong> Ultra-moderne, inspirée des décodeurs traditionnels.</li>
                  <li><strong>Fonctionnalités :</strong> Enregistrement, multi-écrans, Replay ultra-fluide, gestion parfaite de l'EPG.</li>
                  <li><strong>Verdict :</strong> L'investissement (version Premium) vaut chaque centime.</li>
                </ul>

                <h3 className="text-xl font-bold text-white mt-8 mb-3">2. IBO Player : L'Alternative Universelle</h3>
                <p className="leading-relaxed">Parfait pour les Smart TV Samsung (Tizen) et LG (WebOS).</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li><strong>Stabilité :</strong> Excellente gestion des flux lourds (4K).</li>
                  <li><strong>Simplicité :</strong> Activation facile via l'adresse MAC.</li>
                </ul>

                <h3 className="text-xl font-bold text-white mt-8 mb-3">3. IPTV Smarters Pro : Le Classique Gratuit</h3>
                <p className="leading-relaxed">Disponible sur presque toutes les plateformes (iOS, Android, PC, Smart TV).</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li><strong>Accessibilité :</strong> Très facile à configurer avec les codes Xtream.</li>
                  <li><strong>Interface :</strong> VOD et Séries bien séparées du Direct.</li>
                </ul>
              </>
            )}

            {article.id === 3 && (
              <>
                <h2 className="text-2xl font-bold text-white mt-12 mb-4">Comprendre le Buffering IPTV</h2>
                <p className="leading-relaxed">Les coupures (buffering) sont la hantise des utilisateurs IPTV. Avant d'accuser votre fournisseur, voici les 5 points techniques à vérifier pour retrouver un flux 100% stable.</p>
                
                <h3 className="text-xl font-bold text-white mt-8 mb-3">1. Passez au câble Ethernet</h3>
                <p className="leading-relaxed">C'est la règle d'or numéro 1. Le Wi-Fi, même performant, subit des micro-coupures et des interférences (murs, autres appareils). Connectez votre Smart TV ou Box directement à votre routeur avec un câble RJ45 Cat 6 ou supérieur.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-3">2. Redémarrez votre Routeur et votre Box</h3>
                <p className="leading-relaxed">Un simple redémarrage de votre équipement réseau permet de vider le cache et de réattribuer une adresse IP propre. Faites-le au moins une fois par mois.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-3">3. Vérifiez votre débit réel (Speedtest)</h3>
                <p className="leading-relaxed">Pour de la 4K, il vous faut un minimum stable de 25 Mbps. Pour de la FHD, 15 Mbps suffisent. Réalisez un test de débit directement sur l'appareil qui diffuse l'IPTV, pas sur votre téléphone.</p>

                <h3 className="text-xl font-bold text-white mt-8 mb-3">4. Changez les DNS de votre appareil</h3>
                <p className="leading-relaxed">Les serveurs DNS de votre fournisseur d'accès internet peuvent parfois bloquer ou ralentir les flux IPTV. Changez-les pour des DNS publics rapides :</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Cloudflare : 1.1.1.1 (Primaire) et 1.0.0.1 (Secondaire)</li>
                  <li>Google : 8.8.8.8 (Primaire) et 8.8.4.4 (Secondaire)</li>
                </ul>

                <h3 className="text-xl font-bold text-white mt-8 mb-3">5. Utilisez un bon lecteur vidéo (App)</h3>
                <p className="leading-relaxed">Des applications mal codées gèrent mal la mémoire tampon (buffer size). Sur Android, préférez TiviMate ou XCIPTV. Sur Smart TV, optez pour IBO Player ou Flix IPTV.</p>
              </>
            )}

          </div>

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col items-center text-center">
            <h4 className="text-2xl font-black text-white uppercase tracking-tight mb-4">
              Prêt à profiter du meilleur de l'IPTV ?
            </h4>
            <p className="text-slate-400 mb-8 max-w-lg">
              Rejoignez des milliers de clients satisfaits et profitez d'une stabilité 4K inégalée avec Voraxtv.
            </p>
            <a href="#pricing" className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full font-black text-white uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_30px_rgba(8,145,178,0.3)]">
              Voir nos offres Premium
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
