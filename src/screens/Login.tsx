import React from 'react';
import { LoginPage as AnimatedLogin } from '../components/ui/animated-characters-login-page';

interface LoginProps {
  onLogin: (userData: any) => void;
}

export default function Login({ onLogin }: LoginProps) {
  return <AnimatedLogin onLogin={onLogin} />;
}

