import { useState, useEffect } from 'react';
import { Trophy, Clock, CheckCircle, Flame, Target as TargetIcon, Star, Check, X, ArrowLeft } from 'lucide-react';
import LayoutPreloader from '../components/ui/layout-preloader';

interface ChallengesProps {
  userCode: string;
}

export default function Challenges({ userCode }: ChallengesProps) {
  const [activeTab, setActiveTab] = useState<'daily'|'weekly'|'achievement'>('daily');
  const [data, setData] = useState<any>(null);
  const [ranks, setRanks] = useState<any[]>([]);
  const [showRanks, setShowRanks] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:3001/api/v1/public/students/${userCode}/challenges`)
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
      
    fetch('http://localhost:3001/api/v1/public/ranks')
      .then(res => res.json())
      .then(setRanks)
      .catch(console.error);
  }, [userCode]);

  if (!data) return <LayoutPreloader message="Cargando misiones..." />;

  const dailyChallenges = data.filter((c: any) => c.challenge.type === 'DAILY').map((c: any) => ({
    id: c.id, title: c.challenge.title, desc: c.challenge.description, diff: c.challenge.difficulty, points: c.challenge.pointsReward, xp: c.challenge.xpReward, current: c.progress, target: c.challenge.targetValue, completed: c.status === 'COMPLETED'
  }));
  const weeklyChallenges = data.filter((c: any) => c.challenge.type === 'WEEKLY').map((c: any) => ({
    id: c.id, title: c.challenge.title, desc: c.challenge.description, diff: c.challenge.difficulty, points: c.challenge.pointsReward, xp: c.challenge.xpReward, current: c.progress, target: c.challenge.targetValue, completed: c.status === 'COMPLETED'
  }));
  const achievements = data.filter((c: any) => c.challenge.type === 'ACHIEVEMENT').map((c: any) => ({
    id: c.id, title: c.challenge.title, desc: c.challenge.description, diff: c.challenge.difficulty, points: c.challenge.pointsReward, xp: c.challenge.xpReward, current: c.progress, target: c.challenge.targetValue, completed: c.status === 'COMPLETED'
  }));



  const challenges = activeTab === 'daily' ? dailyChallenges : (activeTab === 'weekly' ? weeklyChallenges : achievements);
  const completedCount = challenges.filter(c => c.completed).length;

  if (showRanks) {
    return (
      <div className="space-y-6 pb-20 md:pb-0 animate-in slide-in-from-right-4 duration-300 fade-in">
        <div className="flex items-center gap-3">
          <button onClick={() => setShowRanks(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6 text-gray-800" />
          </button>
          <h2 className="text-2xl font-bold text-gray-800">Sistema de Rangos</h2>
        </div>
        
        <div className="bg-[#00513b] text-white rounded-[2rem] p-8 shadow-xl relative overflow-hidden">
          <div className="absolute right-[-10%] top-[-20%] w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 flex items-center gap-4">
             <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shrink-0 shadow-lg">
               <Trophy className="w-8 h-8 text-yellow-400" />
             </div>
             <div>
                <h3 className="font-black text-2xl tracking-tight mb-1">Camino al Éxito</h3>
                <p className="text-white/80 text-sm font-medium leading-relaxed">Gana XP completando misiones y reciclando en el quiosco inteligente para desbloquear los siguientes niveles.</p>
             </div>
          </div>
        </div>

        <div className="space-y-4">
          {ranks.map((r, i) => (
            <div key={r.id} className="group relative flex items-center gap-4 p-4 rounded-[2rem] bg-white border border-gray-100 shadow-sm transition-all hover:shadow-md hover:border-emerald-100">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-100 flex flex-col items-center justify-center font-black text-gray-800 text-2xl shadow-inner shrink-0 group-hover:bg-emerald-50 group-hover:border-emerald-200 group-hover:text-[#00513b] transition-colors">
                <span className="text-[10px] text-gray-400 font-bold uppercase -mb-1.5 leading-none group-hover:text-emerald-500 transition-colors">Nvl</span>
                {i + 1}
              </div>
              <div className="flex-1 relative z-10">
                <h4 className="font-bold text-gray-800 text-lg mb-1">{r.name}</h4>
                <div className="flex items-center gap-2">
                   <div className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 shrink-0">
                     <Star className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
                   </div>
                   <p className="text-sm text-gray-600 font-medium">Requiere <span className="font-bold text-[#00513b]">{r.minXp} XP</span></p>
                </div>
              </div>
            </div>
          ))}
          {ranks.length === 0 && (
            <div className="text-center py-10 bg-white border border-gray-100 rounded-[2rem]">
               <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100">
                 <TargetIcon className="w-8 h-8 text-gray-400" />
               </div>
               <p className="text-gray-500 font-medium">No hay rangos configurados aún.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="bg-[#00513b] text-white rounded-[2rem] p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-[-10%] top-[-20%] w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <span className="bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-4">
            Misiones Activas
          </span>
          <h2 className="text-3xl font-black mb-2">Retos y Desafíos</h2>
          <p className="text-white/80 text-sm font-medium max-w-md mb-6">
            Completa misiones para ganar puntos extra y subir en el ranking. ¡Nuevos retos cada día y cada semana!
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-black/20 rounded-2xl p-4 border border-white/10 backdrop-blur-sm">
              <p className="text-xs text-white/70 font-bold uppercase tracking-wider mb-1">Completados ({activeTab === 'daily' ? 'Hoy' : (activeTab === 'weekly' ? 'Semana' : 'Total')})</p>
              <p className="text-2xl font-black flex items-center gap-2">
                {completedCount}/{challenges.length} <Trophy className="w-5 h-5 text-yellow-400" />
              </p>
            </div>
            <div className="bg-black/20 rounded-2xl p-4 border border-white/10 backdrop-blur-sm">
              <p className="text-xs text-white/70 font-bold uppercase tracking-wider mb-1">Puntos Ganados</p>
              <p className="text-2xl font-black text-[#8bd6b6]">
                {challenges.filter(c => c.completed).reduce((acc, curr) => acc + curr.points, 0)} pts
              </p>
            </div>
            <div className="bg-black/20 rounded-2xl p-4 border border-white/10 backdrop-blur-sm hidden md:block">
              <p className="text-xs text-white/70 font-bold uppercase tracking-wider mb-1">XP Ganada</p>
              <p className="text-2xl font-black text-[#a6f2d1]">
                {challenges.filter(c => c.completed).reduce((acc, curr) => acc + curr.xp, 0)} XP
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Ranks Banner */}
      <div className="bg-[#00513b]/5 border border-[#00513b]/20 rounded-2xl p-4 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-[#00513b]">Camino al Éxito</h3>
          <p className="text-xs text-gray-600 font-medium">Hay {ranks.length} rangos disponibles. ¡Gana XP para desbloquearlos!</p>
        </div>
        <button onClick={() => setShowRanks(true)} className="px-4 py-2 bg-[#00513b] text-white text-xs font-bold rounded-xl whitespace-nowrap hover:bg-[#00513b]/90 transition-colors">
          Ver Rangos
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white border border-gray-100 rounded-2xl p-2 shadow-sm flex flex-col sm:flex-row gap-2">
        <button 
          onClick={() => setActiveTab('daily')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-colors ${activeTab === 'daily' ? 'bg-[#00513b] text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          Retos Diarios
        </button>
        <button 
          onClick={() => setActiveTab('weekly')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-colors ${activeTab === 'weekly' ? 'bg-[#00513b] text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          Retos Semanales
        </button>
        <button 
          onClick={() => setActiveTab('achievement')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 ${activeTab === 'achievement' ? 'bg-[#00513b] text-white shadow-md' : 'text-amber-600 hover:bg-amber-50'}`}
        >
          <Star className="w-4 h-4" /> Logros Especiales
        </button>
      </div>
      
      <p className="text-xs text-gray-500 font-medium flex items-center justify-center gap-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
        <Clock className="w-4 h-4 text-[#00513b]" /> 
        {activeTab === 'daily' ? 'Los retos diarios se renuevan cada día a las 00:00 AM.' : (activeTab === 'weekly' ? 'Los retos semanales se renuevan los Lunes a las 00:00 AM.' : 'Los logros especiales no tienen fecha de expiración.')}
      </p>

      {/* List */}
      <div className="space-y-4">
        {challenges.map(challenge => {
          const p = (challenge.current / challenge.target) * 100;
          return (
            <div key={challenge.id} className={`bg-white border ${challenge.completed ? 'border-green-200 bg-green-50/30' : 'border-gray-100'} rounded-2xl p-6 shadow-sm relative overflow-hidden transition-all hover:shadow-md`}>
              
              {challenge.completed && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
              )}

              <div className="flex flex-col md:flex-row gap-6 relative z-10">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border ${challenge.completed ? 'bg-green-500 border-green-600 text-white' : 'bg-orange-50 border-orange-100 text-orange-500'}`}>
                  {challenge.completed ? <Check className="w-8 h-8" /> : <ChallengeIcon difficulty={challenge.diff} />}
                </div>
                
                <div className="flex-1 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div>
                      <h4 className={`font-bold text-lg ${challenge.completed ? 'text-green-800' : 'text-gray-800'}`}>{challenge.title}</h4>
                      <p className="text-sm text-gray-500 font-medium">{challenge.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`flex items-center gap-1 font-black text-sm ${challenge.completed ? 'text-green-600' : 'text-[#00513b]'}`}>
                        +{challenge.points} pts
                      </span>
                      <span className="text-gray-300 font-bold">|</span>
                      <span className={`flex items-center gap-1 font-black text-sm ${challenge.completed ? 'text-green-600' : 'text-emerald-500'}`}>
                        +{challenge.xp} XP
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider ${getDifficultyColor(challenge.diff)}`}>
                      {challenge.diff}
                    </span>
                    <span className="text-xs font-bold text-gray-400">
                      Progreso: {challenge.current}/{challenge.target}
                    </span>
                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`h-3 rounded-full transition-all duration-1000 ${challenge.completed ? 'bg-green-500' : 'bg-orange-400'}`} 
                      style={{ width: `${p}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ChallengeIcon({ difficulty }: { difficulty: string }) {
  if (difficulty === 'Fácil') return <CheckCircle className="w-8 h-8" />;
  if (difficulty === 'Épico') return <Flame className="w-8 h-8" />;
  if (difficulty === 'Difícil') return <Star className="w-8 h-8" />;
  return <TargetIcon className="w-8 h-8" />;
}

function getDifficultyColor(diff: string) {
  switch(diff) {
    case 'Fácil': return 'bg-green-100 text-green-700';
    case 'Media': return 'bg-blue-100 text-blue-700';
    case 'Difícil': return 'bg-orange-100 text-orange-700';
    case 'Épico': return 'bg-purple-100 text-purple-700';
    default: return 'bg-gray-100 text-gray-700';
  }
}
