import React, { useState, useEffect } from 'react';
import { Search, Filter, Leaf, Package, MapPin, Calendar, Wine, Recycle } from 'lucide-react';
import LayoutPreloader from '../components/ui/layout-preloader';

interface HistoryProps {
  userCode: string;
}

export default function History({ userCode }: HistoryProps) {
  const [showImpactModal, setShowImpactModal] = useState(false);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/api/v1/public/students/${userCode}/history`)
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, [userCode]);

  if (!data) return <LayoutPreloader message="Cargando historial..." />;

  const { stats, activity } = data;

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-[#00513b]">Historial</h2>
      </header>

      {/* Top Banner Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Reciclado */}
        <div className="bg-[#0b5f49] text-white rounded-[1.5rem] p-6 shadow-sm relative overflow-hidden">
          <Leaf className="absolute right-[-10%] bottom-[-20%] w-32 h-32 text-white/10" />
          <p className="text-[10px] font-bold uppercase tracking-wider mb-2 opacity-80">Total Reciclado</p>
          <p className="text-4xl font-black mb-1">{stats?.totalRecycled || 0}</p>
          <p className="text-xs font-medium opacity-80 mt-1">productos totales</p>
        </div>
        
        {/* Puntos Totales */}
        <div className="bg-[#8bd6b6] text-[#00513b] rounded-[1.5rem] p-6 shadow-sm relative overflow-hidden">
          <div className="absolute right-[-10%] bottom-[-20%] w-32 h-32 rounded-full border-[20px] border-[#00513b]/10"></div>
          <p className="text-[10px] font-bold uppercase tracking-wider mb-2 opacity-80">Puntos Totales</p>
          <p className="text-4xl font-black mb-1">{stats?.totalPoints || 0}</p>
          <p className="text-xs font-medium opacity-80 mt-1">EcoPoints acumulados</p>
        </div>

        {/* Categorías */}
        <div className="bg-[#e2e8f0] text-gray-800 rounded-[1.5rem] p-6 shadow-sm relative overflow-hidden">
          {/* Shapes decor */}
          <div className="absolute right-6 bottom-4 flex gap-4 text-gray-300 opacity-50">
             <div className="w-12 h-12 border-[4px] border-current"></div>
             <div className="w-12 h-12 rounded-full border-[4px] border-current"></div>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-wider mb-2 text-gray-500">Categorías</p>
          <p className="text-4xl font-black mb-2">{stats?.categoriesCount || 4}</p>
          <div className="flex gap-1 mt-4">
             <div className="w-2 h-2 rounded-full bg-blue-500"></div>
             <div className="w-2 h-2 rounded-full bg-orange-400"></div>
             <div className="w-2 h-2 rounded-full bg-gray-400"></div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-1/2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Buscar en tu historial..." 
            className="w-full h-12 pl-12 pr-4 rounded-xl border border-gray-200 bg-white shadow-sm focus:ring-2 focus:ring-[#065f46]/20 focus:border-[#065f46] outline-none transition-all placeholder:text-gray-400 font-medium"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto hide-scrollbar pb-1 sm:pb-0">
          <button className="flex items-center gap-2 bg-[#00513b] text-white px-5 py-3 rounded-full text-sm font-bold shadow-sm whitespace-nowrap hover:bg-[#004532]">
            <Filter className="w-4 h-4" /> Filtrar
          </button>
          <button className="bg-gray-200 text-gray-700 px-5 py-3 rounded-full text-sm font-bold whitespace-nowrap hover:bg-gray-300">Todos</button>
          <button className="bg-[#f8f9fa] text-gray-600 border border-gray-200 px-5 py-3 rounded-full text-sm font-bold whitespace-nowrap hover:bg-gray-100">Plástico</button>
          <button className="bg-[#f8f9fa] text-gray-600 border border-gray-200 px-5 py-3 rounded-full text-sm font-bold whitespace-nowrap hover:bg-gray-100">Metal</button>
        </div>
      </div>

      {/* Activity List */}
      <div>
        <h3 className="font-bold text-lg text-gray-800 mb-4">Actividad Reciente</h3>
        <div className="space-y-4">
          {activity.map((item: any) => {
            const hasPlastic = item.plastic > 0;
            const hasGlass = item.glass > 0;
            const hasMetal = item.metal > 0;
            const hasPaper = item.paper > 0;
            let catName = 'MIXTO';
            let bg = 'bg-gray-100';
            let color = 'text-gray-600';
            let Icon = Recycle;
            
            if (hasPlastic && !hasGlass && !hasMetal && !hasPaper) { catName = 'PLÁSTICO'; bg = 'bg-blue-50'; color = 'text-blue-600'; Icon = Package; }
            else if (hasGlass && !hasPlastic && !hasMetal && !hasPaper) { catName = 'VIDRIO'; bg = 'bg-green-50'; color = 'text-green-600'; Icon = Wine; }
            else if (hasMetal && !hasPlastic && !hasGlass && !hasPaper) { catName = 'METAL'; bg = 'bg-orange-50'; color = 'text-orange-500'; Icon = Wine; }
            else if (hasPaper && !hasPlastic && !hasGlass && !hasMetal) { catName = 'PAPEL/CARTÓN'; bg = 'bg-yellow-50'; color = 'text-yellow-600'; Icon = Package; }

            return (
              <div key={item.id} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow group relative pr-12">
                 <div className="flex items-center gap-4">
                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${bg} ${color}`}>
                     <Icon className="w-5 h-5" />
                   </div>
                   <div>
                     <h4 className="font-bold text-gray-800 text-sm mb-1">{catName === 'MIXTO' ? 'Reciclaje Mixto' : `Material de ${catName}`}</h4>
                     <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 font-medium">
                       <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Máquina Recicladora</span>
                       <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(item.createdAt).toLocaleDateString('es-PE')}</span>
                       <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${color} ${bg}`}>{catName}</span>
                     </div>
                   </div>
                 </div>
                 <div className="flex flex-col sm:items-end justify-between self-stretch">
                     <div className="text-right sm:mt-0 font-black text-[#00513b]">
                       +{item.points} pts
                     </div>
                 </div>
                 
                 <div className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-300 group-hover:text-[#00513b] transition-colors cursor-pointer">
                   &gt;
                 </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Motivational Banner */}
      <div className="bg-[#00513b] text-white rounded-[1.5rem] p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="relative z-10 w-full md:w-2/3">
          <h3 className="text-3xl font-black mb-3">¡Sigue así, Jorge!</h3>
          <p className="text-white/80 font-medium leading-relaxed mb-6">
            Has ahorrado el equivalente a 15 litros de agua este mes reciclando tus envases en la universidad.
          </p>
          <button 
            onClick={() => setShowImpactModal(true)}
            className="bg-white text-[#00513b] px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-sm w-full sm:w-auto"
          >
            Ver Impacto Ambiental
          </button>
        </div>
        <div className="relative z-10 w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-[#8bd6b6] overflow-hidden flex-shrink-0 shadow-lg mt-4 md:mt-0 mx-auto">
           <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&h=400&fit=crop" alt="Impact" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Impact Modal Overlay */}
      {showImpactModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2rem] w-full max-w-md p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShowImpactModal(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition-colors font-bold"
            >
              ✕
            </button>
            
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <Leaf className="w-10 h-10" />
              </div>
            </div>
            
            <h3 className="text-2xl font-black text-center text-gray-800 mb-2">Tu Impacto</h3>
            <p className="text-center text-gray-500 font-medium mb-8">
              Gracias a tu esfuerzo, el planeta respira mejor. Este es tu impacto acumulado:
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 bg-[#f0fdf4] p-4 rounded-2xl border border-green-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-500 shadow-sm flex-shrink-0">
                  💧
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">15 Litros</h4>
                  <p className="text-xs font-medium text-gray-500">Agua potable ahorrada</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-[#fff1f2] p-4 rounded-2xl border border-rose-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-rose-500 shadow-sm flex-shrink-0">
                  ☁️
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">45.8 kg</h4>
                  <p className="text-xs font-medium text-gray-500">CO2 evitado al ambiente</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-[#fefce8] p-4 rounded-2xl border border-yellow-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-yellow-500 shadow-sm flex-shrink-0">
                  🌳
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">3 Árboles</h4>
                  <p className="text-xs font-medium text-gray-500">Salvados de la tala</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowImpactModal(false)}
              className="w-full bg-[#00513b] text-white font-bold py-4 rounded-2xl hover:bg-[#004532] transition-colors shadow-lg"
            >
              ¡Genial! Seguir reciclando
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
