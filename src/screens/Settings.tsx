import React, { useState, useEffect } from 'react';
import { Bell, Moon, Lock, Shield, HelpCircle, LogOut, ChevronRight, ArrowLeft, Smartphone, Key, FileText, Mail, MessageSquare, QrCode, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import OTPDialog from '../components/ui/otpdialog';

type SettingsView = 'main' | 'notifications' | 'security' | 'privacy' | 'support' | 'whats-new';

export default function Settings({ onLogout, initialView = 'main', userCode }: { onLogout: () => void, initialView?: string, userCode: string }) {
  const [activeView, setActiveView] = useState<SettingsView>(initialView as SettingsView);
  const [toast, setToast] = useState<string | null>(null);

  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    if (initialView) {
      setActiveView(initialView as SettingsView);
    }
    fetch(`http://localhost:3001/api/v1/public/students/${userCode}/dashboard`)
      .then(res => res.json())
      .then(data => setSettings(data.student))
      .catch(console.error);
  }, [initialView, userCode]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const renderView = () => {
    switch (activeView) {
      case 'notifications': return <NotificationsView onBack={() => setActiveView('main')} userCode={userCode} settings={settings} setSettings={setSettings} />;
      case 'security': return <SecurityView onBack={() => setActiveView('main')} showToast={showToast} userCode={userCode} settings={settings} setSettings={setSettings} />;
      case 'privacy': return <PrivacyView onBack={() => setActiveView('main')} showToast={showToast} />;
      case 'support': return <SupportView onBack={() => setActiveView('main')} showToast={showToast} />;
      case 'whats-new': return <WhatsNewView onBack={() => setActiveView('main')} />;
      default: return (
        <div className="space-y-6 animate-in slide-in-from-left-4 duration-300 fade-in pb-20 md:pb-0">
          <header>
            <h2 className="text-2xl font-bold text-gray-800">Configuración</h2>
          </header>

          <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm">
            <div className="divide-y divide-gray-100">
              <SettingsItem icon={<Bell className="w-5 h-5 text-gray-500" />} label="Notificaciones" onClick={() => setActiveView('notifications')} />
              <SettingsItem icon={<Lock className="w-5 h-5 text-gray-500" />} label="Seguridad de la cuenta" onClick={() => setActiveView('security')} />
              <SettingsItem icon={<Shield className="w-5 h-5 text-gray-500" />} label="Políticas y Privacidad" onClick={() => setActiveView('privacy')} />
              <SettingsItem icon={<HelpCircle className="w-5 h-5 text-gray-500" />} label="Soporte" onClick={() => setActiveView('support')} />
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm mt-6">
            <button 
              onClick={onLogout}
              className="w-full flex items-center justify-between p-5 hover:bg-red-50 text-red-600 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-red-50 text-red-500 p-2.5 rounded-xl group-hover:bg-red-100 group-hover:text-red-600 transition-colors">
                   <LogOut className="w-5 h-5" />
                </div>
                <span className="font-black">Cerrar Sesión</span>
              </div>
            </button>
          </div>
        </div>
      );
    }
  };

  return (
    <>
      {renderView()}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg text-sm font-bold z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {toast}
        </div>
      )}
    </>
  );
}

// --- SUBVIEWS ---

function NotificationsView({ onBack, userCode, settings, setSettings }: any) {
  const [toggles, setToggles] = useState({ 
    push: settings?.notificationsEnabled ?? true, 
    email: false, 
    challenges: true, 
    points: true 
  });

  const updateSetting = (key: string, value: boolean) => {
    fetch(`http://localhost:3001/api/v1/public/students/${userCode}/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [key]: value })
    });
  };

  const toggle = (key: keyof typeof toggles) => {
    const newVal = !toggles[key];
    setToggles(prev => ({ ...prev, [key]: newVal }));
    if (key === 'push') {
      updateSetting('notificationsEnabled', newVal);
      if (setSettings) setSettings({ ...settings, notificationsEnabled: newVal });
    }
  };

  return (
    <SubViewLayout title="Notificaciones" onBack={onBack}>
      <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm">
        <div className="divide-y divide-gray-100">
          <ToggleItem label="Notificaciones Push" desc="Recibe alertas en tu dispositivo" active={toggles.push} onToggle={() => toggle('push')} />
          <ToggleItem label="Resumen por Correo" desc="Impacto semanal en tu bandeja" active={toggles.email} onToggle={() => toggle('email')} />
          <ToggleItem label="Nuevos Retos" desc="Avisos sobre retos especiales" active={toggles.challenges} onToggle={() => toggle('challenges')} />
          <ToggleItem label="Puntos Acreditados" desc="Alertas al reciclar exitosamente" active={toggles.points} onToggle={() => toggle('points')} />
        </div>
      </div>
    </SubViewLayout>
  );
}

function SecurityView({ onBack, showToast, userCode, settings, setSettings }: any) {
  const [mfa, setMfa] = useState(settings?.twoFactorEnabled ?? false);
  const [isOtpOpen, setIsOtpOpen] = useState(false);

  const updateSetting = (key: string, value: any) => {
    fetch(`http://localhost:3001/api/v1/public/students/${userCode}/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [key]: value })
    });
  };

  const handleMfaToggle = () => {
    if (!mfa) {
      setIsOtpOpen(true);
    } else {
      setMfa(false);
      updateSetting('twoFactorEnabled', false);
      if (setSettings) setSettings({ ...settings, twoFactorEnabled: false });
      showToast('Autenticación de 2 Factores deshabilitada.');
    }
  };

  return (
    <SubViewLayout title="Seguridad" onBack={onBack}>
      <div className="space-y-6">
        <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm flex items-center gap-4">
          <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex flex-shrink-0 items-center justify-center">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-black text-gray-800 text-lg">Cuenta Protegida</h3>
            <p className="text-sm text-gray-500 font-medium leading-tight">Las contraseñas son gestionadas por la Universidad.</p>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm">
          <div className="divide-y divide-gray-100">
            <ToggleItem 
              label="Autenticación de 2 Factores" 
              desc="Mayor seguridad para tu cuenta" 
              active={mfa} 
              onToggle={handleMfaToggle} 
            />
          </div>
        </div>

        <div>
          <h4 className="font-bold text-gray-800 mb-3 ml-2">Dispositivos Activos</h4>
          <div className="bg-white border border-gray-100 rounded-[1.5rem] p-5 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <Smartphone className="w-6 h-6 text-[#00513b]" />
              <div>
                <p className="font-bold text-sm text-gray-800">{settings?.activeDevice || "Dispositivo Principal"}</p>
                <p className="text-xs text-gray-500 font-medium">Activo ahora</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <OTPDialog 
        open={isOtpOpen} 
        onOpenChange={setIsOtpOpen} 
        onVerifySuccess={() => {
          setMfa(true);
          updateSetting('twoFactorEnabled', true);
          if (setSettings) setSettings({ ...settings, twoFactorEnabled: true });
          showToast('Autenticación de 2 Factores activada con éxito.');
        }} 
      />
    </SubViewLayout>
  );
}

function PrivacyView({ onBack, showToast }: { onBack: () => void, showToast: (msg: string) => void }) {
  return (
    <SubViewLayout title="Políticas y Privacidad" onBack={onBack}>
      <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-3 text-[#00513b] mb-2">
           <FileText className="w-6 h-6" />
           <h3 className="font-black text-lg">Uso de tus Datos</h3>
        </div>
        <p className="text-sm text-gray-600 font-medium leading-relaxed">
          En <strong>EcoRecicla UTP</strong> respetamos tu privacidad. Los datos generados por tu actividad de reciclaje se utilizan exclusivamente para:
        </p>
        <ul className="list-disc list-inside text-sm text-gray-600 font-medium space-y-2">
          <li>Cálculo de puntos y niveles.</li>
          <li>Estadísticas anónimas de impacto ambiental del campus.</li>
          <li>Asignación de recompensas y cupones.</li>
        </ul>
        <p className="text-sm text-gray-600 font-medium leading-relaxed">
          Tus datos personales están protegidos por el área de TI de la universidad y no son compartidos con terceros sin tu consentimiento.
        </p>
        <div className="pt-4 mt-4 border-t border-gray-100">
          <button onClick={() => showToast('Generando archivo PDF con tus datos...')} className="text-sm font-bold text-[#00513b] hover:underline">
            Descargar mis datos (PDF)
          </button>
        </div>
      </div>
    </SubViewLayout>
  );
}

function SupportView({ onBack, showToast }: { onBack: () => void, showToast: (msg: string) => void }) {
  const [showFAQ, setShowFAQ] = useState(false);
  
  // States for modals
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  return (
    <SubViewLayout title="Soporte Técnico" onBack={onBack}>
      <div className="space-y-4">
        <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm divide-y divide-gray-100">
          <div>
            <SupportLink 
              icon={<MessageSquare className="w-5 h-5" />} 
              label="Preguntas Frecuentes (FAQ)" 
              onClick={() => setShowFAQ(!showFAQ)}
            />
            {showFAQ && (
              <div className="px-6 pb-6 pt-2 bg-gray-50 text-sm text-gray-600 space-y-4">
                <div>
                  <p className="font-bold text-gray-800">¿Cómo gano puntos?</p>
                  <p className="mt-1">Acércate a la máquina Tachito, escanea el QR en la pantalla y deposita tus botellas.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-800">No recibí mis puntos</p>
                  <p className="mt-1">Si la máquina falló, reporta el problema usando la opción de abajo.</p>
                </div>
              </div>
            )}
          </div>
          <SupportLink 
            icon={<Mail className="w-5 h-5" />} 
            label="Contactar a TI" 
            onClick={() => setIsContactOpen(true)}
          />
          <SupportLink 
            icon={<QrCode className="w-5 h-5" />} 
            label="Reportar problema con máquina" 
            onClick={() => setIsReportOpen(true)}
          />
        </div>

        <div className="bg-[#f8f9fa] border border-gray-100 rounded-[1.5rem] p-6 text-center mt-6">
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Versión de la App</p>
           <p className="text-sm font-black text-gray-800">EcoRecicla v1.0.0 (Build 42)</p>
        </div>
      </div>

      {/* MODAL: Contactar a TI */}
      {isContactOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsContactOpen(false)} />
          <div className="relative z-10 w-full max-w-sm bg-white rounded-[2rem] p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Mensaje a Soporte TI</h3>
            <p className="text-sm text-gray-500 mb-4">¿En qué podemos ayudarte?</p>
            <textarea 
              className="w-full h-32 p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00513b] resize-none mb-4"
              placeholder="Describe tu problema aquí..."
            ></textarea>
            <div className="flex gap-3">
              <button onClick={() => setIsContactOpen(false)} className="flex-1 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors">Cancelar</button>
              <button 
                onClick={() => {
                  setIsContactOpen(false);
                  showToast('Tu mensaje ha sido enviado a TI.');
                }} 
                className="flex-1 py-3 bg-[#00513b] text-white font-bold rounded-xl shadow-lg hover:bg-[#004532] transition-colors"
              >
                Enviar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Reportar Máquina */}
      {isReportOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsReportOpen(false)} />
          <div className="relative z-10 w-full max-w-sm bg-white rounded-[2rem] p-6 shadow-2xl animate-in zoom-in-95 duration-200 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-8 h-8 text-gray-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Escanear Máquina</h3>
            <p className="text-sm text-gray-500 mb-6">Para reportar una falla, necesitas acercarte a la máquina y escanear el código QR de mantenimiento que aparece en su pantalla.</p>
            <button 
              onClick={() => {
                setIsReportOpen(false);
                showToast('Escáner de mantenimiento abierto.');
              }} 
              className="w-full py-3 bg-gray-900 text-white font-bold rounded-xl shadow-lg hover:bg-black transition-colors"
            >
              Abrir Escáner QR
            </button>
            <button onClick={() => setIsReportOpen(false)} className="w-full mt-3 py-3 text-gray-500 font-bold hover:text-gray-800 transition-colors">Cerrar</button>
          </div>
        </div>
      )}
    </SubViewLayout>
  );
}

// --- SUBVIEWS ---

function WhatsNewView({ onBack }: { onBack: () => void }) {
  return (
    <SubViewLayout title="¿Qué hay de nuevo?" onBack={onBack}>
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-[#00513b] to-[#0b5f49] p-6 rounded-[2rem] text-white shadow-lg relative overflow-hidden">
          <Sparkles className="absolute right-4 top-4 w-16 h-16 opacity-10" />
          <h3 className="text-xl font-black mb-2">Versión 1.2 - Junio 2026</h3>
          <p className="text-sm font-medium opacity-90">Mejoramos la experiencia de EcoRecicla basada en sus comentarios.</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm">
          <h4 className="font-bold text-gray-800 mb-4 text-lg">Nuevas Funciones</h4>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <div className="mt-1 bg-green-100 text-green-600 p-1.5 rounded-full"><CheckCircle2 className="w-4 h-4" /></div>
              <div>
                <p className="font-bold text-gray-800 text-sm">Nueva Galería de Insignias</p>
                <p className="text-xs text-gray-500 font-medium">Hemos añadido 40 nuevas insignias en tu perfil para que desbloquees al reciclar.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="mt-1 bg-green-100 text-green-600 p-1.5 rounded-full"><CheckCircle2 className="w-4 h-4" /></div>
              <div>
                <p className="font-bold text-gray-800 text-sm">Módulo "Mis Cupones"</p>
                <p className="text-xs text-gray-500 font-medium">Ya puedes guardar y ver tu historial de cupones canjeados en una bóveda segura.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="mt-1 bg-green-100 text-green-600 p-1.5 rounded-full"><CheckCircle2 className="w-4 h-4" /></div>
              <div>
                <p className="font-bold text-gray-800 text-sm">Escáner Optimizado</p>
                <p className="text-xs text-gray-500 font-medium">Mejoramos la animación y la fluidez a la hora de conectarse con los tachos.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </SubViewLayout>
  );
}

function SubViewLayout({ title, children, onBack }: { title: string, children: React.ReactNode, onBack: () => void }) {
  return (
    <div className="space-y-6 animate-in slide-in-from-right-8 duration-300 fade-in pb-20 md:pb-0">
      <header className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm border border-gray-100 hover:bg-gray-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h2 className="text-xl font-black text-gray-800">{title}</h2>
      </header>
      {children}
    </div>
  );
}

function SettingsItem({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <div className="flex items-center justify-between p-5 hover:bg-gray-50 transition-colors cursor-pointer group" onClick={onClick}>
      <div className="flex items-center gap-4">
        <div className="text-gray-500 group-hover:text-[#00513b] transition-colors">
          {icon}
        </div>
        <span className="font-bold text-gray-800">{label}</span>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-[#00513b] transition-colors" />
    </div>
  );
}

function ToggleItem({ label, desc, active, onToggle }: { label: string, desc: string, active: boolean, onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between p-5 hover:bg-gray-50 transition-colors cursor-pointer group" onClick={onToggle}>
      <div>
        <p className="font-bold text-sm text-gray-800">{label}</p>
        <p className="text-xs text-gray-500 font-medium mt-0.5">{desc}</p>
      </div>
      <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${active ? 'bg-[#00513b]' : 'bg-gray-200'}`}>
        <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-sm ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
      </div>
    </div>
  );
}

function SupportLink({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick?: () => void }) {
  return (
    <button onClick={onClick} className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors group">
      <div className="flex items-center gap-4">
        <div className="text-gray-400 group-hover:text-[#00513b] transition-colors">
          {icon}
        </div>
        <span className="font-bold text-gray-800">{label}</span>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-[#00513b] transition-colors" />
    </button>
  );
}
