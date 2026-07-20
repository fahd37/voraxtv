import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface LegalViewProps {
  type: 'privacy' | 'terms';
}

export const LegalView: React.FC<LegalViewProps> = ({ type }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 pb-24 pt-32">
      <div className="container mx-auto px-4 max-w-4xl">
        <a href="#" className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-bold text-sm uppercase tracking-wider mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour à l'accueil
        </a>

        <div className="bg-slate-900 border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
          {type === 'privacy' ? (
            <div className="text-slate-300 space-y-6">
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-8">Politique de confidentialité</h1>
              <p className="text-slate-400">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
              
              <h2 className="text-2xl font-bold text-white mt-12 mb-4">1. Informations que nous collectons</h2>
              <p className="leading-relaxed">Voraxtv s'engage à protéger votre vie privée. Nous collectons uniquement les informations nécessaires pour traiter vos commandes et assurer le bon fonctionnement de notre service technique.</p>
              
              <h2 className="text-2xl font-bold text-white mt-12 mb-4">2. Utilisation de vos données</h2>
              <p className="leading-relaxed">Vos informations sont utilisées exclusivement pour :</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Le traitement de vos commandes et abonnements.</li>
                <li>Le support technique et l'assistance client.</li>
                <li>L'envoi de mises à jour importantes concernant votre service.</li>
              </ul>
              
              <h2 className="text-2xl font-bold text-white mt-12 mb-4">3. Protection et Sécurité</h2>
              <p className="leading-relaxed">Toutes vos transactions sont cryptées et gérées par des partenaires de paiement sécurisés (Stripe, PayPal). Nous ne stockons aucune information bancaire sur nos serveurs.</p>
              
              <h2 className="text-2xl font-bold text-white mt-12 mb-4">4. Partage d'informations</h2>
              <p className="leading-relaxed">Nous ne vendons, n'échangeons ni ne louons vos informations personnelles à des tiers.</p>
            </div>
          ) : (
            <div className="text-slate-300 space-y-6">
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-8">Conditions Générales</h1>
              <p className="text-slate-400">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
              
              <h2 className="text-2xl font-bold text-white mt-12 mb-4">1. Acceptation des conditions</h2>
              <p className="leading-relaxed">En utilisant les services de Voraxtv, vous acceptez d'être lié par les présentes conditions générales d'utilisation.</p>
              
              <h2 className="text-2xl font-bold text-white mt-12 mb-4">2. Description du Service</h2>
              <p className="leading-relaxed">Voraxtv fournit une infrastructure réseau et un service de routage permettant aux utilisateurs d'accéder à leurs listes M3U et applications IPTV. Nous ne fournissons, n'hébergeons ni ne diffusons aucun contenu multimédia. L'utilisateur est seul responsable du contenu ajouté via notre technologie de routage.</p>
              
              <h2 className="text-2xl font-bold text-white mt-12 mb-4">3. Responsabilité de l'utilisateur</h2>
              <p className="leading-relaxed">Vous êtes responsable de l'utilisation de votre abonnement. Le partage de compte n'est pas autorisé et entraînera la suspension immédiate du service sans remboursement.</p>
              
              <h2 className="text-2xl font-bold text-white mt-12 mb-4">4. Politique de Remboursement</h2>
              <p className="leading-relaxed">Nous offrons une période d'essai et vous invitons à tester notre service avant tout engagement long terme. Les remboursements sont étudiés au cas par cas par notre support technique en cas de panne majeure de l'infrastructure.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
