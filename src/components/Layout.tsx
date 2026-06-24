import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScreenType, User } from '../types';
import { Leaf, LogOut, Settings, User as UserIcon, History, Target, Gift, QrCode, Home, Plus } from 'lucide-react';
import { ExpandableTabs, TabItem } from './ui/expandable-tabs';
import { UserDropdown } from './ui/user-dropdown';

interface LayoutProps {
  children: React.ReactNode;
  activeScreen: ScreenType;
  onNavigate: (screen: ScreenType, subView?: string) => void;
  onLogout: () => void;
  user: User;
}

export default function Layout({ children, activeScreen, onNavigate, onLogout, user }: LayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeScreen]);

  const tabs: TabItem[] = [
    { type: 'tab', title: 'Inicio', icon: Home, id: 'dashboard' },
    { type: 'separator' },
    { type: 'tab', title: 'Máquina', icon: QrCode, id: 'scanner' },
    { type: 'tab', title: 'Recompensas', icon: Gift, id: 'rewards' },
    { type: 'tab', title: 'Retos', icon: Target, id: 'challenges' },
    { type: 'tab', title: 'Historial', icon: History, id: 'history', hideOnMobile: true },
    { type: 'tab', title: 'Perfil', icon: UserIcon, id: 'profile' },
    { type: 'tab', title: 'Config.', icon: Settings, id: 'settings', hideOnMobile: true },
    { type: 'separator', hideOnMobile: true },
    { type: 'tab', title: 'Salir', icon: LogOut, id: 'logout', hideOnMobile: true },
  ];

  const handleTabChange = (id: string | null) => {
    if (id === 'logout') {
      onLogout();
    } else if (id) {
      onNavigate(id as ScreenType);
    }
  };

  return (
    <div className="flex flex-col bg-surface min-h-screen relative pb-24">
      {/* Top Header */}
      <header className="bg-surface-card border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-3 text-primary">
          <div className="bg-primary-light/20 p-2 text-primary rounded-xl">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight uppercase">EcoRecicla</h1>
            <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Recicla y Gana</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <h2 className="font-bold text-on-surface text-sm">{user.name}</h2>
            <p className="text-[10px] text-primary font-bold uppercase tracking-wider">{user.level}</p>
          </div>
          <UserDropdown 
            user={{ 
              name: user.name, 
              username: `@${user.name.split(' ')[0].toLowerCase()}`, 
              avatar: "", 
              initials: user.initials, 
              status: "online" 
            }} 
            onAction={(action: string) => {
              if (action === 'logout') onLogout();
              if (action === 'profile') onNavigate('profile');
              if (action === 'history') onNavigate('history');
              if (action === 'settings') onNavigate('settings', 'main');
              if (action === 'support') onNavigate('settings', 'support');
              if (action === 'notifications') onNavigate('settings', 'notifications');
              if (action === 'whats-new') onNavigate('settings', 'whats-new');
            }}
          />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col relative overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex-1 flex flex-col w-full h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer (Minimal Watermark) */}
      <div className="mt-8 mb-4 text-center">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          EcoRecicla © {new Date().getFullYear()} UTP
        </p>
      </div>



      {/* Bottom Floating Navigation (Expandable Tabs) */}
      <div className="fixed bottom-6 md:bottom-8 left-0 right-0 z-50 pointer-events-none px-4">
        <div className="pointer-events-auto mx-auto w-fit max-w-full overflow-x-auto hide-scrollbar rounded-full shadow-lg bg-primary">
          <ExpandableTabs 
            tabs={tabs} 
            defaultSelected={activeScreen}
            onChange={handleTabChange} 
            className="border-none shadow-none"
          />
        </div>
      </div>
    </div>
  );
}


