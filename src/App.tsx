import { useState, useEffect } from 'react';
import { ScreenType, User, Stats, MaterialBreakdown } from './types';
import Layout from './components/Layout';
import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import Scanner from './screens/Scanner';
import Rewards from './screens/Rewards';
import Challenges from './screens/Challenges';
import History from './screens/History';
import Profile from './screens/Profile';
import Settings from './screens/Settings';
import { customScannerAnimations } from './utils/styles';

// Mock Data
const MOCK_USER: User = {
  name: 'Estudiante',
  initials: 'ES',
  code: 'U00000000',
  level: 'Eco Iniciado',
  points: 0,
  nextLevelPoints: 100,
  memberSince: 'Recién Unido'
};

const MOCK_STATS: Stats = {
  recycledItems: 127,
  co2Saved: 45.8,
  currentStreak: 12
};

const MOCK_MATERIALS: MaterialBreakdown = {
  plastic: 45,
  glass: 32,
  paper: 20,
  metal: 25
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('login');
  const [activeSubView, setActiveSubView] = useState<string | undefined>();
  const [user, setUser] = useState<User | null>(null);

  // Check localStorage for session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('tachito_user');
    const storedToken = localStorage.getItem('tachito_token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setActiveScreen('dashboard');
    }
  }, []);

  const handleLogin = (userData: any) => {
    const student = userData.student;
    const mappedUser: User = {
      name: student.name,
      initials: student.name.substring(0, 2).toUpperCase(),
      code: student.code,
      level: `Nivel ${Math.floor(student.totalExperience / 100) + 1}`,
      points: student.pointsBalance,
      nextLevelPoints: (Math.floor(student.totalExperience / 100) + 1) * 100,
      memberSince: new Date(student.createdAt).toLocaleDateString('es-PE', { month: 'long', year: 'numeric' })
    };
    
    setUser(mappedUser);
    localStorage.setItem('tachito_user', JSON.stringify(mappedUser));
    localStorage.setItem('tachito_token', userData.token);
    handleNavigate('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('tachito_user');
    localStorage.removeItem('tachito_token');
    handleNavigate('login');
  };
  
  const handleNavigate = (screen: ScreenType, subView?: string) => {
    setActiveScreen(screen);
    setActiveSubView(subView);
  };
  
  // Inject custom global animations safely
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      ${customScannerAnimations}
      .hide-scrollbar::-webkit-scrollbar { display: none; }
      .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <Dashboard user={user || MOCK_USER} onNavigate={handleNavigate} />;
      case 'scanner':
        return <Scanner />;
      case 'rewards':
        return <Rewards currentPoints={user?.points || 0} userCode={user?.code} />;
      case 'challenges':
        return <Challenges userCode={user?.code || 'U00000000'} />;
      case 'history':
        return <History userCode={user?.code || 'U00000000'} />;
      case 'profile':
        return <Profile user={user || MOCK_USER} />;
      case 'settings':
        return <Settings onLogout={handleLogout} initialView={activeSubView} userCode={user?.code || 'U00000000'} />;
      default:
        return <Dashboard user={user || MOCK_USER} onNavigate={handleNavigate} />;
    }
  };

  // Login bypass structure
  if (activeScreen === 'login') {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout 
      user={user || MOCK_USER}
      activeScreen={activeScreen} 
      onNavigate={handleNavigate}
      onLogout={handleLogout}
    >
      {renderScreen()}
    </Layout>
  );
}
