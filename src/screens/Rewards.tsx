import React, { useState, useEffect } from 'react';
import { Search, Info, ArrowRight, X, CheckCircle2, Copy, Check, BookmarkPlus, Ticket } from 'lucide-react';
import { SlideToUnlock } from '../components/ui/slide-to-unlock';
import Coupons from './Coupons';
export default function Rewards({ currentPoints, userCode }: { currentPoints: number, userCode?: string }) {
  const filters = ['Todas', 'Destacadas', 'Descuentos', 'Donaciones'];

  const [rewards, setRewards] = useState<any[]>([]);
  const [redeemingReward, setRedeemingReward] = useState<number | null>(null);
  const [unlockedReward, setUnlockedReward] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [showCoupons, setShowCoupons] = useState(false);
  const [infoReward, setInfoReward] = useState<any | null>(null);
  const [generatedCoupon, setGeneratedCoupon] = useState<string | null>(null);
  const [redeemError, setRedeemError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/v1/public/rewards')
      .then(res => res.json())
      .then(data => setRewards(data))
      .catch(err => console.error('Error fetching rewards', err));
  }, []);

  const handleUnlock = async (id: number) => {
    if (!userCode) return;
    try {
      const res = await fetch('http://localhost:3001/api/v1/public/rewards/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentCode: userCode, rewardId: id })
      });
      const data = await res.json();
      if (!res.ok) {
        setRedeemError(data.message || 'Error al canjear');
        setUnlockedReward(id); // Show error in modal
      } else {
        setGeneratedCoupon(data.couponCode);
        setUnlockedReward(id); // Show success in modal
      }
    } catch (e) {
      setRedeemError('Error de conexión');
      setUnlockedReward(id);
    }
  };

  const closeRedemption = () => {
    setRedeemingReward(null);
    setUnlockedReward(null);
    setCopied(false);
    setGeneratedCoupon(null);
    setRedeemError(null);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeReward = rewards.find(r => r.id === redeemingReward);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (activeReward || infoReward) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [activeReward, infoReward]);

  if (showCoupons) {
    return <Coupons onBack={() => setShowCoupons(false)} userCode={userCode} />;
  }

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#00513b]">Canjea tus Logros</h2>
          <p className="text-gray-600 text-sm mt-1">Utiliza tus puntos acumulados para obtener beneficios en tus tiendas favoritas.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button 
            onClick={() => setShowCoupons(true)}
            className="flex items-center justify-center gap-2 bg-white border border-[#00513b] text-[#00513b] px-4 py-4 rounded-2xl font-bold shadow-sm hover:bg-[#00513b] hover:text-white transition-colors h-full"
          >
            <Ticket className="w-5 h-5" /> Mis Cupones
          </button>
          <div className="bg-[#00513b] text-white px-6 py-4 rounded-2xl flex flex-col shadow-lg">
             <span className="text-xs font-bold text-white/80 uppercase tracking-wider mb-1">Puntos Disponibles</span>
             <div className="text-3xl font-black">{currentPoints} <span className="text-lg opacity-80">★</span></div>
          </div>
        </div>
      </header>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Buscar recompensas o marcas..." 
            className="w-full h-12 pl-12 pr-4 rounded-xl border border-gray-200 bg-white shadow-sm focus:ring-2 focus:ring-[#065f46]/20 focus:border-[#065f46] outline-none transition-all placeholder:text-gray-400 font-medium"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
          {filters.map((filter, index) => (
            <button 
              key={filter}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold transition-colors ${
                index === 0 
                  ? 'bg-[#00513b] text-white shadow-sm' 
                  : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rewards.map(reward => (
          <div key={reward.id} className="bg-white border border-gray-100 rounded-[1.5rem] overflow-hidden shadow-sm flex flex-col group hover:shadow-md transition-all">
            <div className="h-40 relative">
              <img src={reward.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=300&fit=crop'} alt={reward.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 right-3 bg-[#065f46] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-sm bg-opacity-90">
                Especial
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-lg text-[#00513b]">{reward.name}</h3>
                <span className="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-1 rounded-md">Stock: {reward.stock}</span>
              </div>
              <p className="text-gray-500 text-xs font-medium leading-relaxed mb-6">{reward.description}</p>

              <div className="mt-auto">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-6 h-6 rounded-full bg-[#00513b] text-white flex items-center justify-center text-xs">★</span>
                  <span className="text-[#00513b] font-black text-xl">{reward.pointsCost || reward.points} <span className="text-sm font-bold text-gray-500">pts</span></span>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => setRedeemingReward(reward.id)}
                    className="flex-1 bg-[#00513b] text-white font-bold py-3 rounded-xl hover:bg-[#004532] transition-colors shadow-sm"
                  >
                    Canjear
                  </button>
                  <button 
                    onClick={() => setInfoReward(reward)}
                    className="w-12 border border-gray-300 text-gray-500 flex justify-center items-center rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <Info className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#f8f9fa] border border-gray-100 rounded-[1.5rem] p-6 lg:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden">
        <div>
          <h4 className="text-xl font-bold text-[#00513b] mb-2">¿Quieres más puntos?</h4>
          <p className="text-gray-600 text-sm font-medium">Participa en los retos semanales de reciclaje y multiplica tus ganancias. ¡Cada botella cuenta para el planeta y para tus premios!</p>
        </div>
        <button className="whitespace-nowrap bg-[#00513b] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#004532] transition-colors flex items-center gap-2">
           Explorar Retos <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Redemption Modal */}
      {activeReward && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <SlideToUnlock
            className="w-full max-w-sm mx-auto shadow-2xl relative"
            sliderText={`Desliza para canjear (${activeReward.points} pts)`}
            onUnlock={() => handleUnlock(activeReward.id)}
            unlockedContent={
              redeemError ? (
                <div className="flex flex-col items-center justify-center text-center py-4 animate-in zoom-in duration-300">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                    <X className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">No se pudo canjear</h3>
                  <p className="text-sm text-gray-500 mb-6 px-4">{redeemError}</p>
                  <button 
                    onClick={closeRedemption}
                    className="w-full text-gray-500 font-bold py-2 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    Cerrar ventana
                  </button>
                </div>
              ) : (
              <div className="flex flex-col items-center justify-center text-center py-4 animate-in zoom-in duration-300">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">¡Canje Exitoso!</h3>
                <p className="text-sm text-gray-500 mb-6 px-4">Tu cupón para {activeReward.name} se generó correctamente.</p>
                
                <div className="bg-gray-50 px-4 py-4 rounded-xl border border-gray-200 border-dashed w-full mb-6 relative">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest absolute top-2 left-4">Tu Código</span>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-2xl font-black text-[#00513b] tracking-widest select-all">
                      {generatedCoupon}
                    </span>
                    <button 
                      onClick={() => copyCode(generatedCoupon || '')}
                      className="p-2 bg-white rounded-lg border border-gray-200 text-gray-500 hover:text-[#00513b] hover:bg-gray-50 transition-colors shadow-sm"
                      title="Copiar código"
                    >
                      {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full">
                  <button 
                    onClick={() => {
                      closeRedemption();
                      setShowCoupons(true);
                    }}
                    className="w-full bg-[#00513b] text-white font-bold py-3.5 rounded-xl hover:bg-[#004532] transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    <BookmarkPlus className="w-5 h-5" /> Guardar en mis cupones
                  </button>
                  <button 
                    onClick={closeRedemption}
                    className="w-full text-gray-500 font-bold py-2 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    Cerrar ventana
                  </button>
                </div>
                </div>
              )
            }
          >
            {!unlockedReward && (
              <div className="flex flex-col items-center text-center relative">
                <button 
                  onClick={closeRedemption} 
                  className="absolute right-0 top-0 p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200 transition-colors z-10"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="w-24 h-24 rounded-[1.5rem] overflow-hidden shadow-md mb-4 border border-gray-100 mt-2">
                  <img src={activeReward.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=300&fit=crop'} alt={activeReward.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-bold text-2xl text-[#00513b] mb-2">{activeReward.name}</h3>
                <p className="text-sm text-gray-500 font-medium px-2">{activeReward.description}</p>
                <div className="mt-6 flex flex-col items-center">
                   <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Costo Total</span>
                   <span className="text-4xl font-black text-gray-800">{activeReward.pointsCost || activeReward.points} <span className="text-lg text-gray-500">pts</span></span>
                </div>
              </div>
            )}
          </SlideToUnlock>
        </div>
      )}

      {/* Info Modal */}
      {infoReward && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2rem] w-full max-w-md p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setInfoReward(null)}
              className="absolute top-4 right-4 p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200 transition-colors z-10"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-16 h-16 rounded-[1rem] overflow-hidden mb-4 shadow-sm border border-gray-100">
              <img src={infoReward.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=300&fit=crop'} alt={infoReward.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-black text-gray-800 mb-2">Acerca de {infoReward.name}</h3>
            <p className="text-sm text-gray-600 mb-6 font-medium leading-relaxed">{infoReward.description}</p>
            
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mb-6">
              <h4 className="font-bold text-gray-800 text-sm mb-2">Términos y Condiciones</h4>
              <ul className="text-xs text-gray-500 space-y-2 list-disc list-inside">
                <li>Válido por 30 días a partir del momento de canje.</li>
                <li>No acumulable con otras promociones o descuentos.</li>
                <li>Muestra el código QR o dicta el código ECO en caja.</li>
                <li>Stock disponible sujeto a disponibilidad del local.</li>
              </ul>
            </div>

            <button 
              onClick={() => setInfoReward(null)}
              className="w-full bg-[#00513b] text-white font-bold py-3.5 rounded-xl hover:bg-[#004532] transition-colors shadow-md"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
