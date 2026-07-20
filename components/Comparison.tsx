
import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';

export const Comparison: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4">
            ARRÊTEZ DE <span className="text-red-500">VOUS FAIRE PLUMER.</span>
          </h2>
          <p className="text-slate-400 text-lg font-bold">Pourquoi payer 150€/mois pour plusieurs abonnements ?</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Traditional Way */}
          <div className="bg-slate-900/40 border border-white/5 p-8 rounded-[2.5rem] opacity-60">
            <h3 className="text-xl font-black uppercase text-slate-500 mb-8 tracking-widest italic">Ancienne Méthode</h3>
            <ul className="space-y-6">
              <li className="flex justify-between items-center bg-white/5 p-4 rounded-2xl">
                <span className="text-slate-400 font-bold uppercase text-xs">Canal+ & BeIN Sports</span>
                <span className="text-white font-black">~50€/Mois</span>
                <X className="text-red-500" size={20} />
              </li>
              <li className="flex justify-between items-center bg-white/5 p-4 rounded-2xl">
                <span className="text-slate-400 font-bold uppercase text-xs">Netflix & Disney+</span>
                <span className="text-white font-black">~35€/Mois</span>
                <X className="text-red-500" size={20} />
              </li>
              <li className="flex justify-between items-center bg-white/5 p-4 rounded-2xl">
                <span className="text-slate-400 font-bold uppercase text-xs">Amazon & Apple TV</span>
                <span className="text-white font-black">~20€/Mois</span>
                <X className="text-red-500" size={20} />
              </li>
              <li className="flex justify-between items-center border-t border-white/10 pt-6">
                <span className="text-white font-black uppercase">TOTAL MENSUEL</span>
                <span className="text-red-500 text-2xl font-black">105€+</span>
              </li>
            </ul>
          </div>

          {/* Voraxtv Way */}
          <div className="bg-gradient-to-br from-slate-900 to-black border-2 border-cyan-500 p-8 rounded-[2.5rem] shadow-[0_0_80px_-20px_rgba(34,211,238,0.3)] relative group">
            <div className="absolute -top-4 right-8 bg-cyan-500 text-slate-950 text-[10px] font-black px-6 py-2 rounded-full uppercase tracking-widest animate-bounce">
              LA SEULE SOLUTION
            </div>
            
            <h3 className="text-xl font-black uppercase text-cyan-400 mb-8 tracking-widest italic">Solution Voraxtv</h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 bg-cyan-500/10 p-4 rounded-2xl border border-cyan-500/20">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center text-slate-950 flex-shrink-0">
                  <Check size={18} strokeWidth={3} />
                </div>
                <div>
                  <p className="text-white font-black text-xs uppercase">TOUTES LES APPLICATIONS INCLUSES</p>
                  <p className="text-cyan-500/70 text-[9px] font-bold uppercase">Netflix, Disney+, Prime, HBO, etc.</p>
                </div>
              </li>
              <li className="flex items-center gap-4 bg-cyan-500/10 p-4 rounded-2xl border border-cyan-500/20">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center text-slate-950 flex-shrink-0">
                  <Check size={18} strokeWidth={3} />
                </div>
                <div>
                  <p className="text-white font-black text-xs uppercase">TOUT LE SPORT MONDIAL</p>
                  <p className="text-cyan-500/70 text-[9px] font-bold uppercase">LDC, F1, UFC, Top14, etc.</p>
                </div>
              </li>
              <li className="flex items-center gap-4 bg-cyan-500/10 p-4 rounded-2xl border border-cyan-500/20">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center text-slate-950 flex-shrink-0">
                  <Check size={18} strokeWidth={3} />
                </div>
                <div>
                  <p className="text-white font-black text-xs uppercase">QUALITÉ 4K HDR STABLE</p>
                  <p className="text-cyan-500/70 text-[9px] font-bold uppercase">Streaming Sans Latence Garanti</p>
                </div>
              </li>
              <li className="flex items-center gap-4 bg-cyan-500/10 p-4 rounded-2xl border border-cyan-500/20">
                <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center text-slate-950 flex-shrink-0">
                  <Check size={18} strokeWidth={3} />
                </div>
                <div>
                  <p className="text-white font-black text-xs uppercase">CHAÎNES ADULTES 🔞 INCLUSES</p>
                  <p className="text-cyan-500/70 text-[9px] font-bold uppercase">Accès Sécurisé & Masquable</p>
                </div>
              </li>
              <li className="flex justify-between items-center border-t border-cyan-500/30 pt-6">
                <span className="text-white font-black uppercase">COÛT MENSUEL</span>
                <span className="text-cyan-400 text-3xl font-black animate-pulse">~4.99€</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 text-center">
           <a href="#pricing" className="inline-flex items-center gap-4 text-white font-black uppercase italic tracking-tighter group hover:text-cyan-400 transition-colors">
             ÉCONOMISEZ PLUS DE 1200€ PAR AN DÈS AUJOURD'HUI
             <ArrowRight className="group-hover:translate-x-2 transition-transform" />
           </a>
        </div>
      </div>
    </section>
  );
};
