import React, { useState, useEffect } from 'react';
import { MapPin, SmartphoneNfc, QrCode as QrCodeIcon, CheckCircle2, Navigation, AlertCircle, X, Check, Loader2 } from 'lucide-react';

export default function Scanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'success'>('idle');

  const startScan = () => {
    setIsScanning(true);
    setScanStatus('scanning');
    
    // Simulate 3 seconds of scanning before success
    setTimeout(() => {
      setScanStatus('success');
    }, 3000);
  };

  const closeScanner = () => {
    setIsScanning(false);
    setScanStatus('idle');
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-[#00513b]">Conectar con Tachito</h2>
        <p className="text-gray-600 mt-1">Sincroniza tu app con la máquina para acumular puntos.</p>
      </header>
      
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Radar / Connection View */}
        <div className="lg:col-span-7 bg-[#0f172a] w-full rounded-3xl relative overflow-hidden flex flex-col items-center justify-center shadow-xl min-h-[400px] border border-gray-800">
          
          {/* Radar background circles */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[80%] h-[80%] border border-[#8bd6b6]/10 rounded-full absolute animate-[ping_3s_ease-out_infinite]"></div>
            <div className="w-[60%] h-[60%] border border-[#8bd6b6]/20 rounded-full absolute"></div>
            <div className="w-[40%] h-[40%] border border-[#8bd6b6]/30 rounded-full absolute"></div>
            <div className="w-1 h-full bg-[#8bd6b6]/20 absolute animate-[spin_4s_linear_infinite]"></div>
          </div>

          <div className="z-10 bg-[#0f172a] p-4 rounded-full border-2 border-[#8bd6b6] shadow-[0_0_30px_rgba(139,214,182,0.3)] mb-6">
            <SmartphoneNfc className="w-16 h-16 text-[#8bd6b6]" />
          </div>

          <div className="z-10 text-center px-6">
            <h3 className="text-white font-bold text-lg tracking-wide">BUSCANDO MÁQUINAS</h3>
            <p className="text-[#8bd6b6] text-sm mt-2">Acércate a un punto EcoRecicla o escanea el QR en la pantalla.</p>
          </div>

          <button 
            onClick={startScan}
            className="z-10 mt-8 bg-[#8bd6b6] text-[#00513b] font-bold px-8 py-3 rounded-full flex items-center gap-2 hover:bg-white transition-colors shadow-lg"
          >
            <QrCodeIcon className="w-5 h-5" /> Abrir Cámara
          </button>
        </div>

        {/* Instructions and Nearby */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#f8f9fa] border border-gray-100 rounded-3xl overflow-hidden p-6 shadow-sm">
            <h3 className="font-bold text-gray-800 text-lg mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#00513b]" /> ¿Cómo funciona?
            </h3>
            <ul className="space-y-6">
              <Step icon={<MapPin />} title="1. Ubica" text="Ve a cualquier estación Tachito en tu campus." />
              <Step icon={<QrCodeIcon />} title="2. Conecta" text="Usa este botón para leer el código en la pantalla." />
              <Step icon={<SmartphoneNfc />} title="3. Recicla" text="Inserta botellas y la app reflejará tus puntos en vivo." />
            </ul>
          </div>
          
          <div className="bg-white border border-gray-100 rounded-3xl p-5 flex flex-col gap-3 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full blur-xl pointer-events-none"></div>
             <h4 className="font-bold text-gray-800 flex items-center gap-2 relative z-10">
               <Navigation className="w-4 h-4 text-blue-500" /> Tachitos Cercanos
             </h4>
             
             <div className="flex items-center justify-between border-b border-gray-50 pb-2 relative z-10">
               <div>
                 <p className="text-sm font-bold text-[#00513b]">Tachito Pabellón C</p>
                 <p className="text-xs text-gray-500">A 50 metros • Libre</p>
               </div>
               <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]"></span>
             </div>

             <div className="flex items-center justify-between relative z-10">
               <div>
                 <p className="text-sm font-bold text-gray-800">Tachito Cafetería</p>
                 <p className="text-xs text-gray-500">A 120 metros • En uso</p>
               </div>
               <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_5px_rgba(245,158,11,0.5)]"></span>
             </div>
          </div>
        </div>
      </div>

      {/* --- SCANNER MODAL SIMULATION --- */}
      {isScanning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="bg-[#0f172a] border border-gray-800 rounded-[2rem] w-full max-w-md overflow-hidden relative shadow-2xl flex flex-col items-center p-8 text-center">
            
            <button 
              onClick={closeScanner}
              className="absolute top-4 right-4 bg-gray-800 text-gray-400 p-2 rounded-full hover:bg-gray-700 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {scanStatus === 'scanning' ? (
              <>
                <h3 className="text-xl font-bold text-white mb-2">Escaneando...</h3>
                <p className="text-gray-400 text-sm mb-10">Apunta la cámara al código QR de la máquina</p>
                
                <div className="relative w-48 h-48 border-2 border-dashed border-[#8bd6b6] rounded-3xl flex items-center justify-center mb-8">
                  {/* Scanning line animation */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-[#8bd6b6] rounded-full shadow-[0_0_15px_rgba(139,214,182,1)] animate-[scan_2s_ease-in-out_infinite]"></div>
                  
                  {/* Corner markers */}
                  <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-[#8bd6b6] rounded-tl-lg"></div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-[#8bd6b6] rounded-tr-lg"></div>
                  <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-[#8bd6b6] rounded-bl-lg"></div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-[#8bd6b6] rounded-br-lg"></div>
                </div>

                <div className="flex items-center gap-2 text-[#8bd6b6] font-medium">
                  <Loader2 className="w-5 h-5 animate-spin" /> Procesando imagen
                </div>
              </>
            ) : (
              <>
                <div className="w-24 h-24 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-6">
                  <Check className="w-12 h-12" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">¡Tachito Encontrado!</h3>
                <p className="text-gray-400 text-sm mb-8">Conectado exitosamente con <b>Tachito Pabellón C</b>. Puedes empezar a depositar tus envases.</p>
                
                <button 
                  onClick={closeScanner}
                  className="w-full bg-[#8bd6b6] text-[#00513b] font-bold py-3 rounded-xl hover:bg-white transition-colors"
                >
                  Entendido
                </button>
              </>
            )}

            {/* Custom Scan Keyframes embedded here just for the modal */}
            <style>
              {`
                @keyframes scan {
                  0% { top: 0; opacity: 0; }
                  10% { opacity: 1; }
                  90% { opacity: 1; }
                  100% { top: 100%; opacity: 0; }
                }
              `}
            </style>
          </div>
        </div>
      )}
    </div>
  );
}

function Step({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) {
  return (
    <li className="flex gap-4">
      <div className="w-10 h-10 rounded-xl bg-green-50 text-[#00513b] flex-shrink-0 flex items-center justify-center shadow-sm">
        {icon}
      </div>
      <div>
        <p className="font-bold text-gray-800 text-sm mb-0.5">{title}</p>
        <p className="text-gray-500 font-medium text-xs leading-relaxed">{text}</p>
      </div>
    </li>
  );
}
