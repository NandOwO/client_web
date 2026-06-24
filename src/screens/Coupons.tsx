import React, { useState } from 'react';
import { ArrowLeft, Ticket, Check, Copy, AlertCircle, Clock, Package, Gift, QrCode } from 'lucide-react';
import QRCode from 'react-qr-code';

interface CouponsProps {
  onBack: () => void;
  userCode?: string;
}

export default function Coupons({ onBack, userCode }: CouponsProps) {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [activeCoupons, setActiveCoupons] = useState<any[]>([]);
  const [pastCoupons, setPastCoupons] = useState<any[]>([]);
  const [selectedQR, setSelectedQR] = useState<string | null>(null);

  React.useEffect(() => {
    if (!userCode) return;
    fetch(`http://localhost:3001/api/v1/public/students/${userCode}/coupons`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const now = new Date();
          const active = data.filter(c => new Date(c.expiresAt) > now);
          const past = data.filter(c => new Date(c.expiresAt) <= now);
          setActiveCoupons(active);
          setPastCoupons(past);
        }
      })
      .catch(err => console.error(err));
  }, [userCode]);

  const copyCode = (id: number, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-8 duration-300 fade-in pb-20 md:pb-0">
      <header className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div>
          <h2 className="text-2xl font-black text-[#00513b]">Mis Cupones</h2>
          <p className="text-gray-500 text-sm font-medium">Gestiona y canjea tus recompensas activas.</p>
        </div>
      </header>

      {/* Active Coupons Section */}
      <div>
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Ticket className="w-5 h-5 text-[#00513b]" /> Cupones Activos
        </h3>
        
        {activeCoupons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeCoupons.map(coupon => (
              <div key={coupon.id} className="bg-white border-2 border-dashed border-[#8bd6b6] rounded-[1.5rem] p-5 relative shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl bg-[#065f46]/10 text-[#065f46]`}>
                      {coupon.reward.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-black text-gray-800">{coupon.reward.name}</h4>
                      <p className="text-sm font-medium text-gray-500">{coupon.reward.description}</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-md uppercase tracking-wider">
                    <Clock className="w-3 h-3" /> Expira: {new Date(coupon.expiresAt).toLocaleDateString('es-PE')}
                  </span>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-between border border-gray-100">
                  <span className="font-mono font-bold text-lg text-gray-700 tracking-widest">{coupon.code}</span>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setSelectedQR(coupon.code)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:text-[#00513b] hover:border-[#00513b] transition-colors"
                    >
                      <QrCode className="w-4 h-4" /> QR
                    </button>
                    <button 
                      onClick={() => copyCode(coupon.id, coupon.code)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-bold text-gray-600 hover:text-[#00513b] hover:border-[#00513b] transition-colors"
                    >
                      {copiedId === coupon.id ? <><Check className="w-4 h-4 text-green-500" /> Copiado</> : <><Copy className="w-4 h-4" /> Copiar</>}
                    </button>
                  </div>
                </div>
                
                {/* Decorative cutouts */}
                <div className="absolute left-[-10px] top-1/2 w-5 h-5 bg-surface rounded-full border-r-2 border-dashed border-[#8bd6b6]"></div>
                <div className="absolute right-[-10px] top-1/2 w-5 h-5 bg-surface rounded-full border-l-2 border-dashed border-[#8bd6b6]"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 border border-gray-100 rounded-[1.5rem] p-8 text-center text-gray-500">
            <Gift className="w-12 h-12 mx-auto text-gray-300 mb-2" />
            <p className="font-bold">No tienes cupones activos</p>
            <p className="text-sm">Canjea tus puntos por recompensas increíbles.</p>
          </div>
        )}
      </div>

      {/* Past Coupons Section */}
      <div className="pt-6">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2 opacity-80">
          <Package className="w-5 h-5 text-gray-500" /> Historial de Cupones
        </h3>
        
        <div className="space-y-3 opacity-70">
          {pastCoupons.map(coupon => (
            <div key={coupon.id} className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg grayscale bg-gray-100 text-gray-500`}>
                  {coupon.reward.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-700">{coupon.reward.name}</h4>
                  <p className="text-xs font-medium text-gray-500">{coupon.reward.description}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Usado/Expirado</span>
                <p className="text-sm font-mono font-medium text-gray-400 mt-1 line-through decoration-gray-300 cursor-pointer hover:text-[#00513b]" onClick={() => setSelectedQR(coupon.code)}>{coupon.code}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QR Modal */}
      {selectedQR && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedQR(null)} />
          <div className="relative z-10 w-full max-w-sm bg-white rounded-[2rem] p-8 shadow-2xl animate-in zoom-in-95 duration-200 text-center flex flex-col items-center">
            <h3 className="text-xl font-black text-gray-800 mb-6">Código de Canje</h3>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
              <QRCode value={selectedQR} size={200} />
            </div>
            <p className="font-mono text-2xl font-black text-gray-700 tracking-widest bg-gray-50 px-6 py-3 rounded-xl border border-gray-100 w-full mb-6">
              {selectedQR}
            </p>
            <p className="text-sm text-gray-500 font-medium mb-6">
              Muestra este código al personal del establecimiento para canjear tu recompensa.
            </p>
            <button 
              onClick={() => setSelectedQR(null)} 
              className="w-full py-3.5 bg-gray-900 text-white font-bold rounded-xl shadow-lg hover:bg-black transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
