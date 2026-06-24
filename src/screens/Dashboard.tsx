import { useEffect, useState } from 'react';
import { User, Stats, MaterialBreakdown } from '../types';
import { Target, QrCode, ArrowRight, Package, LeafyGreen, Zap, Info, Trophy, Medal, Award, GlassWater, Recycle, Wine } from 'lucide-react';
import { UsageBadge } from '../components/ui/bubble-button';
import LayoutPreloader from '../components/ui/layout-preloader';

interface DashboardProps {
  user: User;
  onNavigate: (target: string) => void;
}

export default function Dashboard({ user, onNavigate }: DashboardProps) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/api/v1/public/students/${user.code}/dashboard`)
      .then(res => res.json())
      .then(json => setData(json))
      .catch(console.error);
  }, [user.code]);

  if (!data || data.error) {
    return <LayoutPreloader message={data?.error ? "Error cargando progreso..." : "Conectando con tu progreso..."} />;
  }

  const { stats = {}, materials = {}, monthlyRedemptions = 0, leaderboard = [] } = data;
  const percentage = (user.points / user.nextLevelPoints) * 100;
  const totalMaterials = (materials?.plastic || 0) + (materials?.glass || 0) + (materials?.paper || 0) + (materials?.metal || 0);

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 pb-20 md:pb-0">
      
      {/* --- TOP ROW --- */}
      
      {/* 1. Hero Progress (Left 8 cols) */}
      <div className="lg:col-span-8 bg-[#00513b] text-white rounded-[2rem] p-8 shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[300px]">
        {/* Subtle decorative circle behind */}
        <div className="absolute right-[-10%] top-[-10%] w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 flex-1">
          <span className="bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-6 uppercase tracking-wider">
            Rango: {data?.rankProgress?.currentRank?.name || "Cargando..."}
          </span>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-6xl font-bold tracking-tighter">{data?.student?.totalExperience || 0}</span>
            <span className="text-xl text-white/70 font-semibold">
              {data?.rankProgress?.currentRank?.minXp !== data?.rankProgress?.nextRank?.minXp ? `/ ${data?.rankProgress?.nextRank?.minXp} XP` : 'XP'}
            </span>
          </div>
          <p className="text-sm font-medium italic text-white/90 mb-8">
            {data?.rankProgress?.currentRank?.minXp === data?.rankProgress?.nextRank?.minXp 
                 ? "¡Has alcanzado el rango máximo!" 
                 : `¡Faltan ${(data?.rankProgress?.nextRank?.minXp || 1000) - (data?.student?.totalExperience || 0)} XP para ser ${data?.rankProgress?.nextRank?.name || "el siguiente nivel"}!`}
          </p>

          <div className="w-full bg-black/20 rounded-full h-3 mb-8">
             <div 
                className="bg-[#8bd6b6] h-3 rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(139,214,182,0.5)]" 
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

        {/* Buttons at bottom of hero card */}
        <div className="relative z-10 grid grid-cols-2 gap-4 mt-auto">
          <button 
            onClick={() => onNavigate('scanner')}
            className="bg-white text-[#00513b] rounded-2xl py-4 flex items-center justify-center gap-2 font-bold hover:bg-gray-100 transition-colors shadow-sm"
          >
            <QrCode className="w-5 h-5" /> Escanear QR
          </button>
          
          <button 
            onClick={() => onNavigate('challenges')}
            className="bg-white/10 text-white border border-white/20 rounded-2xl py-4 flex items-center justify-center gap-2 font-bold hover:bg-white/20 transition-colors"
          >
            <Target className="w-5 h-5" /> Ver Retos
          </button>
        </div>
      </div>

      {/* 2. KPI Stacks (Right 4 cols) */}
      <div className="lg:col-span-4 flex flex-col gap-4 justify-between h-full">
        <div className="bg-white border text-left border-gray-100 rounded-[1.5rem] p-5 shadow-sm flex items-center gap-4 flex-1">
          <div className="w-14 h-14 rounded-2xl bg-[#a6f2d1] text-[#00513b] flex items-center justify-center flex-shrink-0">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">Materiales Reciclados</p>
            <p className="text-xl font-bold text-[#00513b]">{stats?.recycledItems || 0} unidades</p>
          </div>
        </div>

        <div className="bg-white border text-left border-gray-100 rounded-[1.5rem] p-5 shadow-sm flex items-center gap-4 flex-1">
          <div className="w-14 h-14 rounded-2xl bg-[#ffdad6] text-[#93000a] flex items-center justify-center flex-shrink-0">
            <LeafyGreen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">CO2 Ahorrado</p>
            <p className="text-xl font-bold text-[#93000a]">{stats?.co2Saved || 0} kg</p>
          </div>
        </div>

        <div className="bg-white border text-left border-gray-100 rounded-[1.5rem] p-5 shadow-sm flex items-center gap-4 flex-1">
          <div className="w-14 h-14 rounded-2xl bg-[#a6f2d1] text-[#00513b] flex items-center justify-center flex-shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">Racha Actual</p>
            <p className="text-xl font-bold text-[#00513b]">{stats?.currentStreak || 0} días</p>
          </div>
        </div>
      </div>


      {/* --- BOTTOM ROW --- */}

      {/* 3. Category Breakdown (Left 4 cols) */}
      <div className="lg:col-span-4 bg-[#f8f9fb] border border-gray-100 p-6 rounded-[2rem] shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-bold text-lg text-gray-800">Materiales por Categoría</h3>
          <Info className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="space-y-6">
          <CategoryBar label="PLÁSTICO" icon={<Package className="w-5 h-5" />} count={materials?.plastic || 0} total={totalMaterials} colorClass="bg-blue-500" textClass="text-blue-600" />
          <CategoryBar label="VIDRIO" icon={<GlassWater className="w-5 h-5" />} count={materials?.glass || 0} total={totalMaterials} colorClass="bg-green-500" textClass="text-green-600" />
          <CategoryBar label="PAPEL / CARTÓN" icon={<Recycle className="w-5 h-5" />} count={materials?.paper || 0} total={totalMaterials} colorClass="bg-orange-300" textClass="text-orange-500" />
          <CategoryBar label="METAL" icon={<Wine className="w-5 h-5" />} count={materials?.metal || 0} total={totalMaterials} colorClass="bg-gray-500" textClass="text-gray-600" />
        </div>
      </div>

      {/* 4. Rewards & Events (Right 8 cols) */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        
        {/* Rewards grid */}
        <div>
          <div className="flex items-center justify-between mb-4 px-2">
            <div className="flex items-center gap-4">
              <h3 className="font-bold text-lg text-gray-800">Recompensas para Ti</h3>
              <div className="flex items-center">
                <UsageBadge 
                  icon={<Package className="w-4 h-4" />} 
                  planName="Canjes Mensuales" 
                  usage={monthlyRedemptions || 0} 
                  limit={6} 
                  tooltipContent={<p>Has realizado {monthlyRedemptions || 0} de tus 6 canjes máximos permitidos este mes.</p>} 
                />
              </div>
            </div>
            <button onClick={() => onNavigate('rewards')} className="text-sm font-bold text-gray-600 flex items-center gap-1 hover:text-[#00513b]">
              Ver todo <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <QuickRewardCard name="plazaVea" initials="pV" desc="S/ 10 de Descuento" points="500" color="text-red-500" bg="bg-red-50" />
            <QuickRewardCard name="Tambo" initials="T+" desc="Combo Empanada" points="800" color="text-purple-500" bg="bg-purple-50" />
            <QuickRewardCard name="Inkafarma" initials="I+" desc="2x1 Bloqueador" points="800" color="text-blue-500" bg="bg-blue-50" />
          </div>
        </div>

        {/* Event Banner */}
        <div className="bg-[#f3f4f5] border border-gray-100 rounded-[1.5rem] p-6 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden relative group cursor-pointer hover:bg-gray-100 transition-colors mt-auto">
          <div className="relative z-10">
            <span className="text-xs font-bold text-[#00513b] uppercase tracking-wider mb-2 block">Evento Semanal</span>
            <h4 className="text-xl font-bold text-gray-800 mb-2">Feria Eco-U de Ingeniería</h4>
            <p className="text-gray-600 text-sm">Lleva tus plásticos este viernes y duplica tus puntos.</p>
          </div>
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl bg-gray-200 overflow-hidden flex-shrink-0 relative">
             {/* Random generic placeholder image for event since we don't have the original */}
             <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300&h=300&fit=crop" alt="Recycling Event" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        </div>

      </div>

      {/* --- NEW ROW: Ranking & Badges --- */}
      <div className="lg:col-span-12 grid lg:grid-cols-2 gap-6 mt-2">
        {/* Leaderboard preview */}
        <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" /> Top Recicladores
            </h3>
            <button className="text-sm font-bold text-gray-600 hover:text-[#00513b]">Ver ranking</button>
          </div>
          <div className="space-y-4">
            {leaderboard?.map((l: any) => (
              <RankingRow 
                key={l.name + l.pos} 
                pos={l.pos} 
                name={l.name} 
                points={l.points.toLocaleString()} 
                color={l.pos === 1 ? "bg-yellow-100 text-yellow-700" : l.pos === 2 ? "bg-gray-100 text-gray-700" : l.pos === 3 ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-700"} 
                isMe={l.isMe} 
              />
            ))}
          </div>
        </div>

        {/* Recent Badges */}
        <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
              <Medal className="w-5 h-5 text-blue-500" /> Logros Recientes
            </h3>
            <button className="text-sm font-bold text-gray-600 hover:text-[#00513b]">Ver logros</button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#f8f9fa] rounded-2xl p-4 flex flex-col items-center justify-center text-center">
              <Award className="w-10 h-10 text-emerald-500 mb-2" />
              <p className="text-xs font-bold text-gray-800">Primera vez</p>
            </div>
            <div className="bg-[#f8f9fa] rounded-2xl p-4 flex flex-col items-center justify-center text-center">
              <Zap className="w-10 h-10 text-yellow-500 mb-2" />
              <p className="text-xs font-bold text-gray-800">Racha x3</p>
            </div>
            <div className="bg-[#f8f9fa] rounded-2xl p-4 flex flex-col items-center justify-center text-center">
              <Package className="w-10 h-10 text-blue-500 mb-2" />
              <p className="text-xs font-bold text-gray-800">100 Botellas</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

function CategoryBar({ label, icon, count, total, colorClass, textClass }: { label: string, icon: React.ReactNode, count: number, total: number, colorClass: string, textClass: string }) {
  const p = Math.round((count / total) * 100) || 0;
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className={`text-xs font-bold tracking-wider flex items-center gap-2 ${textClass}`}>
          {icon} {label}
        </span>
        <span className="text-sm font-bold text-gray-800">{p}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div className={`${colorClass} h-3 rounded-full`} style={{ width: `${p}%` }}></div>
      </div>
    </div>
  );
}

function QuickRewardCard({ name, initials, desc, points, color, bg }: { name: string, initials: string, desc: string, points: string, color: string, bg: string }) {
  return (
    <div className="group relative bg-white border border-gray-100 p-6 rounded-[1.5rem] shadow-sm flex flex-col items-center text-center hover:shadow-xl hover:border-gray-200 transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden">
      {/* Decorative background glow on hover */}
      <div className={`absolute -inset-4 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-2xl rounded-full ${bg}`}></div>
      
      <div className={`relative z-10 w-16 h-16 ${bg} ${color} rounded-2xl flex items-center justify-center font-black text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
        {initials}
      </div>
      <h4 className="relative z-10 font-bold text-gray-800 mb-1 group-hover:text-[#00513b] transition-colors">{name}</h4>
      <p className="relative z-10 text-xs text-gray-500 font-medium mb-6">{desc}</p>
      
      <div className="relative z-10 w-full mt-auto">
        <div className="bg-[#8bd6b6]/20 border border-[#8bd6b6]/30 text-[#00513b] text-xs font-bold px-4 py-2 rounded-xl flex items-center justify-center gap-1 group-hover:bg-[#8bd6b6] group-hover:text-white transition-colors">
          <span>{points} pts</span>
          <ArrowRight className="w-3 h-3 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-1 transition-all" />
        </div>
      </div>
    </div>
  );
}

function RankingRow({ pos, name, points, color, isMe }: any) {
  return (
    <div className={`flex items-center justify-between p-3 rounded-xl border ${isMe ? 'border-[#00513b]/30 bg-[#f0fdf4]' : 'border-gray-100 bg-gray-50'}`}>
      <div className="flex items-center gap-4">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${color}`}>
          {pos}
        </div>
        <span className={`font-bold ${isMe ? 'text-[#00513b]' : 'text-gray-800'}`}>{name} {isMe && '(Tú)'}</span>
      </div>
      <span className="font-bold text-gray-600">{points} pts</span>
    </div>
  );
}
