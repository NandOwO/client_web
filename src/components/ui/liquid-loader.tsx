import React, { useState, useEffect } from 'react';

const LiquidLoading = ({ title = "Cargando..." }: { title?: string }) => {
  const [heights, setHeights] = useState([0, 0, 0, 0, 0]);
  const [droplets, setDroplets] = useState([false, false, false, false, false]);

  const colors = [
    'from-[#8bd6b6] to-[#00513b]',
    'from-emerald-400 to-[#00513b]', 
    'from-teal-400 to-[#004532]',
    'from-green-400 to-[#00513b]',
    'from-[#8bd6b6] to-emerald-600'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeights(prev => prev.map((height, index) => {
        const maxHeight = 80;
        const delay = index * 0.8; 
        const time = Date.now() * 0.001; 
        
        const primaryWave = Math.sin(time + delay);
        const bounceWave = Math.sin(time * 4 + delay) * 0.15;
        const ripple = Math.sin(time * 8 + delay) * 0.05;
        
        const combinedWave = primaryWave + bounceWave + ripple;
        return maxHeight * combinedWave;
      }));

      setDroplets(prev => prev.map((_, index) => {
        const delay = index * 0.8;
        const time = Date.now() * 0.001;
        const waveValue = Math.sin(time + delay);
        return waveValue > 0.8; 
      }));
    }, 32); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-8">
      <div className="flex items-end space-x-4">
        {heights.map((height, index) => (
          <div key={index} className="relative flex flex-col items-center">
            {/* Droplet */}
            <div 
              className={`w-4 h-4 rounded-full bg-gradient-to-r ${colors[index]} mb-3 transition-all duration-500 ease-out ${
                droplets[index] ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                animationDelay: `${index * 0.2}s`,
                filter: 'blur(0.5px)',
                transform: droplets[index] 
                  ? `translateY(${Math.sin(Date.now() * 0.008 + index * 0.5) * 3}px) scale(${0.8 + Math.sin(Date.now() * 0.006 + index * 0.3) * 0.4})` 
                  : 'translateY(10px) scale(0.5)',
                boxShadow: droplets[index] ? `0 0 15px rgba(0, 81, 59, 0.4)` : 'none'
              }}
            />
            
            {/* Main liquid bar */}
            <div
              className={`w-8 sm:w-10 bg-gradient-to-t ${colors[index]} rounded-full transition-all duration-200 ease-out relative overflow-hidden shadow-lg`}
              style={{ 
                height: `${Math.abs(height)}px`,
                transform: height < 0 ? 'scaleY(-1)' : 'scaleY(1)',
                transformOrigin: 'bottom',
                filter: 'blur(0.3px)',
                boxShadow: `0 0 20px rgba(0, 81, 59, 0.3), inset 0 0 20px rgba(255,255,255,0.1)`
              }}
            >
              <div 
                className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-white/40 to-transparent rounded-full"
                style={{
                  transform: `translateY(${Math.sin(Date.now() * 0.003 + index * 0.5) * 1}px) scaleY(${0.8 + Math.sin(Date.now() * 0.004 + index * 0.3) * 0.3})`
                }}
              />
              <div 
                className="absolute inset-0 bg-gradient-to-t from-white/20 via-white/10 to-transparent rounded-full"
                style={{
                  transform: `translateY(${Math.sin(Date.now() * 0.002 + index * 0.5) * 2}px)`,
                  background: `linear-gradient(0deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 50%, transparent 100%)`
                }}
              />
            </div>
            
            {/* Base Droplet */}
            <div 
              className={`w-3 h-3 rounded-full bg-gradient-to-r ${colors[index]} mt-2 transition-all duration-300`}
              style={{
                opacity: Math.sin(Date.now() * 0.003 + index * 0.9) * 0.4 + 0.6,
                transform: `scale(${0.6 + Math.sin(Date.now() * 0.002 + index * 0.6) * 0.4}) translateY(${Math.sin(Date.now() * 0.004 + index * 0.8) * 1}px)`,
                filter: 'blur(0.2px)',
                boxShadow: `0 2px 8px rgba(0, 81, 59, 0.4)`
              }}
            />
          </div>
        ))}
      </div>
      {title && (
        <p className="text-gray-500 font-bold text-sm tracking-widest uppercase animate-pulse">
          {title}
        </p>
      )}
    </div>
  );
};

export default LiquidLoading;
