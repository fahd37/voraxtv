
import React from 'react';

interface CarouselItem {
  id: number;
  title: string;
  image: string;
}

interface InfiniteCarouselProps {
  items: CarouselItem[];
  type?: 'poster' | 'channel';
  direction?: 'normal' | 'reverse';
}

export const InfiniteCarousel: React.FC<InfiniteCarouselProps> = ({ 
  items, 
  type = 'poster', 
  direction = 'normal' 
}) => {
  // Triple the items for a truly seamless and long loop
  const displayItems = [...items, ...items, ...items, ...items];

  return (
    <div className="relative w-full overflow-hidden py-10">
      {/* Side gradients to mask edges - much deeper for premium feel */}
      <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-slate-950 via-slate-950/80 to-transparent z-10 pointer-events-none"></div>

      <div className={`flex gap-6 md:gap-10 whitespace-nowrap ${direction === 'normal' ? 'animate-infinite-scroll' : 'animate-infinite-scroll-reverse'} hover:pause`}>
        {displayItems.map((item, idx) => (
          <div 
            key={`${item.id}-${idx}`}
            className={`
              inline-block flex-shrink-0 transition-all duration-500 group cursor-pointer
              ${type === 'poster' ? 'w-48 md:w-72' : 'w-40 md:w-56'}
            `}
          >
            {type === 'poster' ? (
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden border border-white/5 bg-slate-900 shadow-2xl group-hover:border-cyan-500/50 group-hover:shadow-cyan-500/20 transition-all">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://via.placeholder.com/400x600/0f172a/cbd5e1?text=${encodeURIComponent(item.title)}`;
                  }}
                />
                {/* Visual feedback overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ) : (
              <div className="relative aspect-video flex flex-col items-center justify-center p-4 bg-white/[0.03] backdrop-blur-xl rounded-[2rem] border border-white/10 group-hover:bg-white/[0.07] group-hover:border-cyan-500/50 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition-all duration-500 overflow-hidden">
                {/* Glossy overlay */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
                
                {/* Channel Title with better typography */}
                <div className="relative z-10 flex flex-col items-center gap-1">
                  <span className="text-white font-black text-xl md:text-2xl tracking-[0.15em] italic uppercase group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]">
                    {item.title.split(' ')[0]}
                  </span>
                  {item.title.split(' ').length > 1 && (
                    <span className="text-cyan-400 font-black text-[10px] tracking-[0.4em] uppercase opacity-80">
                      {item.title.split(' ').slice(1).join(' ')}
                    </span>
                  )}
                </div>

                {/* Status Badges */}
                <div className="absolute top-3 right-4 flex gap-1">
                  <span className="bg-cyan-500/20 text-cyan-400 text-[8px] font-black px-2 py-0.5 rounded-sm border border-cyan-500/30">4K</span>
                </div>
                
                <div className="absolute bottom-3 left-4 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-slate-500 text-[8px] font-black uppercase tracking-widest">DIRECT</span>
                </div>

                {/* Reflection effect */}
                <div className="absolute -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-shine pointer-events-none"></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
