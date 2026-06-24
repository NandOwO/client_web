import { useState } from 'react';
import { User, Stats } from '../types';
import { Pencil, Award, MapPin, Leaf, Medal, Flame, Package, Calendar, Recycle, Cloud, Ticket, Lock, Shield, Star, Zap, Droplets, Wind, Sprout, Sun, Mountain, Trees, Trophy } from 'lucide-react';

interface ProfileProps {
  user: User;
  stats: Stats;
}

// Icon mapping
const ICON_MAP: Record<string, any> = {
  Sprout, Leaf, Trees, Star, Award, Medal, Shield, Zap, Flame, Sun, Package, Droplets, Recycle, Wind, Cloud, MapPin, Ticket, Calendar, Mountain, Trophy, Users
};

// Fallback missing icon
function Users(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
}

export default function Profile({ user }: ProfileProps) {
  const [showAllBadges, setShowAllBadges] = useState(false);
  const [allBadges, setAllBadges] = useState<any[]>([]);
  const [obtainedBadgesIds, setObtainedBadgesIds] = useState<Set<number>>(new Set());
  const [data, setData] = useState<any>(null);

  import('react').then(React => {
    React.useEffect(() => {
      fetch('http://localhost:3001/api/v1/public/badges')
        .then(res => res.json())
        .then(data => {
          if(Array.isArray(data)) setAllBadges(data);
        })
        .catch(console.error);
        
      if (user.code !== 'U00000000') {
        fetch(`http://localhost:3001/api/v1/public/students/${user.code}/badges`)
          .then(res => res.json())
          .then(data => {
            if(Array.isArray(data)) {
              setObtainedBadgesIds(new Set(data.map((b: any) => b.badgeId)));
            }
          })
          .catch(console.error);

        fetch(`http://localhost:3001/api/v1/public/students/${user.code}/dashboard`)
          .then(res => res.json())
          .then(setData)
          .catch(console.error);
      }
    }, [user.code]);
  });

  const mergedBadges = allBadges.map(b => ({
    ...b,
    unlocked: obtainedBadgesIds.has(b.id)
  }));
  
  const obtainedBadges = mergedBadges.filter(b => b.unlocked);
  const displayedBadges = showAllBadges ? mergedBadges : mergedBadges.slice(0, 8);

  // Removed redundant badge logic

  const recentActivity = [
    { id: 1, name: 'Botella PET', loc: 'Estación Central A1', date: 'Hoy, 10:45 AM', weight: '0.5 kg', points: 150, color: 'text-blue-500', bg: 'bg-blue-50', icon: <Package className="w-5 h-5" /> },
    { id: 2, name: 'Cartón corrugado', loc: 'Biblioteca Piso 2', date: 'Ayer, 3:20 PM', weight: '2.1 kg', points: 420, color: 'text-orange-500', bg: 'bg-orange-50', icon: <Package className="w-5 h-5" /> },
    { id: 3, name: 'Latas Aluminio', loc: 'Cafetería Jardín', date: '22 Ene, 2025', weight: '0.8 kg', points: 300, color: 'text-gray-500', bg: 'bg-gray-100', icon: <Package className="w-5 h-5" /> },
  ];

  const stats = data?.stats || {};
  const materials = data?.materials || {};
  const totalMaterials = (materials.plastic || 0) + (materials.glass || 0) + (materials.paper || 0) + (materials.metal || 0);

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      
      {/* Top Banner Area */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Identity Card */}
        <div className="lg:col-span-2 bg-white border border-gray-100 rounded-[1.5rem] p-8 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-8 text-center sm:text-left">
          <div className="w-28 h-28 rounded-full bg-gray-200 flex-shrink-0 relative overflow-hidden group shadow-md border-4 border-white">
            <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop" alt="Profile" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
               <Pencil className="w-6 h-6 text-white" />
            </div>
            {/* Status Dot */}
            <div className="absolute bottom-0 right-2 w-6 h-6 bg-[#00513b] border-2 border-white rounded-full"></div>
          </div>
          
          <div className="flex-1 w-full space-y-3">
            <div className="flex flex-col sm:flex-row sm:justify-between items-center sm:items-start gap-4">
              <div>
                <div className="flex items-center gap-3 justify-center sm:justify-start mb-1">
                  <h3 className="text-2xl font-bold text-gray-800">{user.name}</h3>
                  <span className="bg-[#e4fcfa] text-[#00897b] text-xs font-bold px-3 py-1 rounded-full">{user.code}</span>
                </div>
                <p className="text-gray-500 font-medium">Estudiante de Ingeniería Ambiental</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm text-gray-500 font-medium pt-2">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <Calendar className="w-4 h-4" /> {user.memberSince}
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <MapPin className="w-4 h-4" /> Campus Norte, Ciudad de México
              </div>
            </div>
          </div>
        </div>

        {/* Level Card */}
        <div className="bg-[#00513b] border border-[#00513b] rounded-[1.5rem] p-6 shadow-sm flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
           <p className="text-xs text-[#8bd6b6] font-bold uppercase tracking-wider mb-2">PROGRESO ACTUAL</p>
           <h3 className="text-2xl font-bold text-white mb-6">{data?.rankProgress?.currentRank?.name || user.level}</h3>
           
           <div className="flex justify-between items-end mb-2">
             <span className="text-sm font-medium text-white/80">
               {data?.rankProgress?.currentRank?.minXp === data?.rankProgress?.nextRank?.minXp 
                 ? "¡Nivel Máximo Alcanzado!" 
                 : `Próximo: ${data?.rankProgress?.nextRank?.name || "Cargando..."}`}
             </span>
             <span className="text-sm font-bold text-white">
               {data?.student?.totalExperience || 0} {data?.rankProgress?.currentRank?.minXp !== data?.rankProgress?.nextRank?.minXp ? `/ ${data?.rankProgress?.nextRank?.minXp} pts` : "pts"}
             </span>
           </div>
           <div className="w-full bg-black/20 rounded-full h-3">
             <div 
                className="bg-[#8bd6b6] h-3 rounded-full transition-all" 
                style={{ 
                  width: data?.rankProgress 
                    ? (data.rankProgress.nextRank.minXp === data.rankProgress.currentRank.minXp 
                        ? '100%' 
                        : `${Math.min(100, Math.max(0, ((data.student.totalExperience - data.rankProgress.currentRank.minXp) / (data.rankProgress.nextRank.minXp - data.rankProgress.currentRank.minXp)) * 100))}%`)
                    : '0%' 
                }}
             ></div>
           </div>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={<Recycle className="w-5 h-5" />} title="Materiales" val={totalMaterials} sub="unidades" bg="bg-green-50" color="text-green-600" />
        <StatCard icon={<Cloud className="w-5 h-5" />} title="CO2 Ahorrado" val={`${stats.co2Saved || 0} kg`} sub="Equivale a 3 árboles" bg="bg-blue-50" color="text-blue-600" />
        <StatCard icon={<Ticket className="w-5 h-5" />} title="Puntos Totales" val={user.points} sub="Canjeables por beneficios" bg="bg-yellow-50" color="text-yellow-600" />
        <StatCard icon={<Package className="w-5 h-5" />} title="Productos" val={stats.recycledItems || 0} sub="totales" bg="bg-cyan-50" color="text-cyan-600" />
      </div>

      {/* Gamification: Badges */}
      <div className="bg-[#f8f9fb] border border-gray-100 rounded-[2rem] p-6 lg:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h3 className="font-black text-2xl text-gray-800 mb-1">Galería de Insignias</h3>
            <p className="text-sm text-gray-500 font-medium">Has desbloqueado {obtainedBadges.length} de {allBadges.length || 40} logros posibles.</p>
          </div>
          <button 
            onClick={() => setShowAllBadges(!showAllBadges)}
            className="text-sm font-bold text-white bg-[#00513b] px-4 py-2 rounded-xl hover:bg-[#004532] transition-colors"
          >
            {showAllBadges ? 'Ocultar insignias' : 'Ver las 40 insignias'}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {displayedBadges.map(badge => {
            const IconComponent = ICON_MAP[badge.iconName] || Star;
            return (
              <div 
                key={badge.id} 
                className={`rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all ${
                  badge.unlocked 
                    ? 'bg-white shadow-sm hover:shadow-md border border-gray-100' 
                    : 'bg-gray-50 border border-dashed border-gray-200 opacity-60 grayscale'
                }`}
              >
                <div className="relative mb-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    badge.unlocked ? 'bg-[#00513b] text-[#8bd6b6] shadow-md' : 'bg-gray-200 text-gray-400'
                  }`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  {!badge.unlocked && (
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm border border-gray-200">
                      <Lock className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                </div>
                <p className={`text-sm font-bold mb-1 ${badge.unlocked ? 'text-gray-800' : 'text-gray-500'}`}>
                  {badge.name}
                </p>
                <p className="text-[10px] uppercase font-bold text-gray-400">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white border border-gray-100 rounded-[1.5rem] p-6 shadow-sm overflow-hidden">
         <h3 className="font-bold text-lg text-gray-800 mb-6">Actividad Reciente</h3>
         <div className="overflow-x-auto">
           <table className="w-full text-left border-collapse min-w-[600px]">
             <thead>
               <tr className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                 <th className="pb-4 pt-2 font-bold">Material</th>
                 <th className="pb-4 pt-2 font-bold">Ubicación</th>
                 <th className="pb-4 pt-2 font-bold">Fecha</th>
                 <th className="pb-4 pt-2 font-bold">Peso</th>
                 <th className="pb-4 pt-2 font-bold text-right">Puntos</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-50">
               {recentActivity.map(act => (
                 <tr key={act.id} className="hover:bg-gray-50 transition-colors">
                   <td className="py-4">
                     <div className="flex items-center gap-3">
                       <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${act.bg} ${act.color}`}>
                          {act.icon}
                       </div>
                       <span className="font-bold text-sm text-gray-800">{act.name}</span>
                     </div>
                   </td>
                   <td className="py-4 text-xs font-medium text-gray-500">{act.loc}</td>
                   <td className="py-4 text-xs font-medium text-gray-500">{act.date}</td>
                   <td className="py-4 text-xs font-medium text-gray-500">{act.weight}</td>
                   <td className="py-4 text-sm font-black text-[#00513b] text-right">+{act.points}</td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
      </div>

    </div>
  );
}

function StatCard({ icon, title, val, sub, bg, color }: any) {
  return (
    <div className="bg-white border border-gray-100 rounded-[1.5rem] p-5 flex flex-col items-start shadow-sm hover:shadow-md transition-shadow">
       <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-4 ${bg} ${color}`}>
         {icon}
       </div>
       <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">{title}</p>
       <p className="text-2xl font-black text-gray-800 mb-2">{val}</p>
       <p className="text-xs text-gray-500 font-medium">{sub}</p>
    </div>
  );
}
