export type ScreenType = 
  | 'login' 
  | 'dashboard' 
  | 'scanner' 
  | 'rewards' 
  | 'challenges' 
  | 'history' 
  | 'profile' 
  | 'settings';

export interface User {
  name: string;
  initials: string;
  code: string;
  level: string;
  points: number;
  nextLevelPoints: number;
  memberSince: string;
}

export interface Stats {
  recycledItems: number;
  co2Saved: number; // in kg
  currentStreak: number; // in days
}

export interface MaterialBreakdown {
  plastic: number;
  glass: number;
  paper: number;
  metal: number;
}
