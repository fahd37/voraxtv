
import React, { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PURCHASES = [
  { name: "Marc de Paris", plan: "12 MOIS ULTRA", time: "2 min" },
  { name: "Sophie de Lyon", plan: "12 MOIS", time: "5 min" },
  { name: "David de Bruxelles", plan: "12 MOIS TRIO", time: "1 min" },
  { name: "Elena de Genève", plan: "12 MOIS DUO", time: "A l'instant" },
  { name: "Jean de Marseille", plan: "6 MOIS", time: "4 min" }
];

export const PurchaseNotification: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setIsVisible(true), 3000);
    
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % PURCHASES.length);
        setIsVisible(true);
      }, 1000);
    }, 15000);

    return () => {
      clearTimeout(showTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, x: -100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          className="fixed bottom-6 left-6 z-[100] hidden md:flex items-center gap-4 bg-slate-900/90 backdrop-blur-xl border border-cyan-500/30 p-4 rounded-2xl shadow-2xl shadow-cyan-500/10 min-w-[280px]"
        >
          <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center text-slate-950 flex-shrink-0">
             <ShoppingCart size={18} strokeWidth={3} />
          </div>
          <div>
            <p className="text-white text-[11px] font-black uppercase tracking-tight">
              {PURCHASES[current].name} <span className="text-slate-500 font-bold">a commandé le pack</span>
            </p>
            <p className="text-cyan-400 text-xs font-black uppercase italic leading-none mt-0.5">
               {PURCHASES[current].plan}
            </p>
            <p className="text-slate-600 text-[9px] font-bold mt-1 uppercase tracking-widest leading-none">
               Achat Vérifié • Il y a {PURCHASES[current].time}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
