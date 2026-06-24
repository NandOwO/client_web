import React from 'react';
import { InfinityLoader } from './loader-13';

export default function LayoutPreloader({ message = 'Cargando Tachito...' }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm overflow-hidden">
      {/* Noise Animation Background Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1621644788324-42b78b671239?w=800&q=80")', animation: 'noise-animation 1s steps(2) infinite' }} />
      
      <div className="relative z-10 flex flex-col items-center animate-in fade-in zoom-in duration-500">
        <InfinityLoader size={80} className="mb-6 [&>svg>path:last-child]:stroke-[#00513b]" />
        <h2 className="text-[#00513b] font-black text-2xl tracking-tight mb-2 animate-pulse">{message}</h2>
        <p className="text-gray-500 text-sm font-medium">Preparando tu experiencia ecológica</p>
      </div>
    </div>
  );
}
