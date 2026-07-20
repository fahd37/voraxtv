
import React from 'react';
import { PLANS } from '../constants';
import { 
  ArrowRight,
  Zap,
  Star,
  Monitor,
  CheckCircle
} from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-[#020617] relative">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 px-4">
          <div className="bg-cyan-500/10 px-6 py-2 rounded-full border border-cyan-500/20 mb-6 group hover:border-cyan-500/40 transition-all">
             <span className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-3">
               <Zap size={12} fill="currentColor" className="animate-pulse" />
               Tarifs Préférentiels 2025
               <Zap size={12} fill="currentColor" className="animate-pulse" />
             </span>
          </div>
          <h2 className="text-white text-4xl md:text-5xl font-black uppercase tracking-tighter italic text-center leading-none">
            NOS PLANS <span className="text-cyan-400">LES PLUS POPULAIRES</span>
          </h2>
          <div className="flex items-center justify-center gap-6 mt-6">
             <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-cyan-500" />
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Installation Gratuite</span>
             </div>
             <div className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
             <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-cyan-500" />
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Support WhatsApp 24/7</span>
             </div>
          </div>
        </div>

        {/* Plans List */}
        <div className="flex flex-col gap-8">
          {PLANS.map((plan) => (
            <div key={plan.id} className="relative group">
              {/* Top Badge */}
              {plan.topBadge && (
                <div className="absolute -top-3 left-6 md:left-12 z-20">
                  <div className={`
                    px-5 py-1.5 rounded-full shadow-lg border border-white/20 flex items-center gap-2
                    ${plan.topBadgeType === 'danger' 
                      ? 'bg-gradient-to-r from-red-600 to-pink-600 shadow-red-600/40' 
                      : 'bg-gradient-to-r from-amber-500 to-orange-600 shadow-amber-500/40'
                    }
                  `}>
                    <Zap size={12} className="text-white fill-white animate-pulse" />
                    <span className="text-white text-[10px] md:text-[11px] font-black uppercase tracking-wider whitespace-nowrap">
                      {plan.topBadge}
                    </span>
                  </div>
                </div>
              )}

              <div className={`
                relative bg-[#0a0f1e]/60 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-6 md:p-10 transition-all duration-500 
                hover:border-cyan-500/30 hover:bg-[#0d1428] hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)]
                ${plan.topBadge ? 'pt-12' : ''}
              `}>
                <div className="flex flex-col lg:flex-row justify-between gap-10">
                  {/* Left Column: Info & Features */}
                  <div className="flex-grow">
                    <div className="flex items-start gap-5 mb-8">
                      {/* Fake Radio circle */}
                      <div className="mt-1.5 w-6 h-6 rounded-full border-2 border-white/10 flex-shrink-0 group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all flex items-center justify-center bg-white/5">
                        <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-all transform scale-0 group-hover:scale-100"></div>
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter leading-tight italic">
                            {plan.name}
                          </h3>
                        </div>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1.5 flex items-center gap-2">
                          <Monitor size={14} className="text-slate-700" />
                          {plan.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Pills area */}
                    {plan.pills && (
                      <div className="flex flex-wrap gap-2.5 mb-8">
                        {plan.pills.map((pill, idx) => {
                          const isAdult = pill.label.toLowerCase().includes('adulte');
                          return (
                            <div 
                              key={idx}
                              className={`
                                px-4 py-1.5 rounded-full flex items-center gap-2.5 transition-all
                                ${isAdult 
                                  ? 'bg-red-500/10 border border-red-500/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                                  : 'bg-slate-900/60 border border-white/5 text-slate-300'
                                }
                                hover:border-white/20
                              `}
                            >
                              <span className="text-sm">{pill.icon}</span>
                              <span className="text-[10px] font-black uppercase tracking-wide">
                                {pill.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3.5 group/item">
                          <span className="text-cyan-500/50 group-hover/item:text-cyan-400 font-black text-sm transition-colors">+</span>
                          <span className="text-slate-400 text-[11px] font-black uppercase tracking-tight leading-none group-hover/item:text-white transition-colors">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Price */}
                  <div className="flex flex-col items-center lg:items-end justify-center min-w-[160px] bg-white/5 lg:bg-transparent p-6 rounded-3xl lg:p-0 border border-white/5 lg:border-0">
                    <div className="flex items-start text-white group-hover:text-cyan-400 transition-colors">
                      <span className="text-6xl md:text-7xl font-black tracking-tighter leading-none italic">
                        {plan.price}
                      </span>
                      <div className="flex flex-col ml-1">
                        <span className="text-2xl font-black mt-1">€</span>
                        <span className="text-[10px] font-bold uppercase text-slate-500 tracking-widest mt-[-4px]">
                          {plan.period}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer of Card */}
                <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <a 
                    href={plan.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                      w-full sm:w-auto px-12 py-5 rounded-[2rem] text-[13px] font-black uppercase tracking-[0.1em] transition-all duration-500 flex items-center justify-center gap-4 group/btn shadow-2xl relative overflow-hidden
                      ${plan.topBadge 
                        ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-red-600/40 hover:from-white hover:to-white hover:text-red-600' 
                        : 'bg-cyan-400 text-slate-950 shadow-cyan-400/30 hover:bg-white'
                      }
                      hover:-translate-y-1.5 active:scale-95
                    `}
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      {plan.topBadge ? "DÉBLOQUER MAINTENANT" : "CHOISIR CE PACK"}
                      <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                    </span>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="h-4 w-px bg-white/10 hidden sm:block"></div>
                    <span className="text-slate-700 text-[10px] font-black uppercase tracking-[0.3em] italic">
                      {plan.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

