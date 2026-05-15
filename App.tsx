
import React, { useState, useEffect } from 'react';
import { User } from './types';
import { AuthScreen } from './components/AuthScreen';
import { PTDashboard } from './components/PTDashboard';
import { ClientHome } from './components/ClientHome';
import { ProfileScreen } from './components/ProfileScreen';
import { ReloadPrompt } from './components/ReloadPrompt';
import { AdminPanel } from './components/AdminPanel';
import { FloatingVideoPlayer } from './components/FloatingVideoPlayer';
import { Home, User as UserIcon, LogOut, Dumbbell } from 'lucide-react';
import { clsx } from 'clsx';
import { api, isMockMode } from './services/firebase';
import { I18nProvider, useTranslation } from './services/i18n';
import { ThemeProvider } from './services/theme';
import { AlertCircle } from 'lucide-react';
import { AppLoadingSkeleton } from './components/Skeleton';

const AppContent = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'profile'>('home');
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const [adminClicks, setAdminClicks] = useState(0);
  const [showAdmin, setShowAdmin] = useState(false);

  const { t } = useTranslation();

  useEffect(() => {
      const unsubscribe = api.onAuthStateChanged((u) => {
          setUser(u);
          setLoading(false);
      });
      return () => unsubscribe();
  }, []);

  // Safety timeout: if auth is still loading after 8s (e.g. after standby with
  // expired App Check token), force-unblock the UI and show the login screen.
  useEffect(() => {
    if (!loading) return;
    const timeout = setTimeout(() => {
      console.warn('⚠️ Auth timeout: forcing loading = false after 8s');
      setLoading(false);
    }, 8000);
    return () => clearTimeout(timeout);
  }, [loading]);

  // Track online/offline status for the offline banner
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogout = () => {
      api.logout();
      setUser(null);
  };

  const handleAdminTrigger = () => {
      if (!user?.isAdmin) return;
      const newCount = adminClicks + 1;
      setAdminClicks(newCount);
      if (newCount >= 5) {
          setShowAdmin(true);
          setAdminClicks(0);
      }
      setTimeout(() => setAdminClicks(0), 2000);
  };

  const handleProfileClick = () => {
      setActiveTab('profile');
      handleAdminTrigger();
  };

  if (loading) {
      return <AppLoadingSkeleton />;
  }

  const isPending = user?.role === 'pt' && user?.isActive === false;

  const navItems = [
    { id: 'home' as const, label: t('tab_home'), icon: Home },
    { id: 'profile' as const, label: t('tab_profile'), icon: UserIcon },
  ];

  const isLoggedIn = !!user && !isPending;

  return (
    <div className="fixed inset-0 bg-gray-100 dark:bg-gray-950 flex flex-col md:flex-row font-sans transition-colors duration-300">
      {/* Banner per Modalità Demo se mancano variabili d'ambiente (solo in produzione/Netlify) */}
      {isMockMode && (
          <div className="bg-amber-500 text-white px-4 py-2 flex items-center justify-center gap-2 text-xs font-bold z-[10000] animate-pulse">
              <AlertCircle size={14} />
              <span>MODALITÀ DEMO ATTIVA: Configura VITE_FIREBASE_API_KEY su Netlify per attivare il database reale.</span>
          </div>
      )}

      {/* Offline Banner — shown only when logged in and no network */}
      {!isOnline && user && (
          <div className="bg-gray-700/95 backdrop-blur text-white px-4 py-2 flex items-center justify-center gap-2 text-xs font-semibold z-[10000]">
              <span>📶</span>
              <span>Sei offline — i tuoi dati locali sono disponibili. Le modifiche si sincronizzeranno al ritorno online.</span>
          </div>
      )}
      
      {/* Version marker for debugging */}
      <div className="fixed bottom-2 right-2 text-[10px] text-gray-400 z-[9999] opacity-30 select-none pointer-events-none">v1.0.6 - Demo Mode Support</div>

      {/* ===== DESKTOP SIDEBAR (md+, only when logged in) ===== */}
      {isLoggedIn && (
        <aside className="hidden md:flex flex-col w-60 lg:w-64 shrink-0 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 shadow-sm z-20">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100 dark:border-gray-800">
            <div className="bg-blue-600 dark:bg-cyan-500 p-2 rounded-xl shadow-lg shadow-blue-500/30">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-black text-gray-900 dark:text-white tracking-tight">Vibe Gym</span>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => id === 'profile' ? handleProfileClick() : setActiveTab(id)}
                className={clsx(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all',
                  activeTab === id
                    ? 'bg-blue-50 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400 shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                )}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {label}
              </button>
            ))}
          </nav>

          {/* User info + Logout */}
          <div className="px-3 py-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3 px-3 py-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 dark:bg-cyan-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                {user?.name?.[0]?.toUpperCase() || '?'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.name}</p>
                <p className="text-[11px] text-gray-400 truncate">{user?.role?.toUpperCase()}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold text-gray-400 dark:text-gray-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 dark:hover:text-red-400 transition-all"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {t('tab_logout')}
            </button>
          </div>
        </aside>
      )}

      {/* ===== MAIN CONTENT AREA ===== */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {showAdmin && <AdminPanel onClose={() => setShowAdmin(false)} />}

        {!user || isPending ? (
          <div className="flex-1 overflow-y-auto">
            {isPending ? (
              <div className="flex flex-col items-center justify-center min-h-full px-6 py-10 bg-white dark:bg-gray-900">
                <h1 className="text-2xl font-bold text-yellow-600 mb-2">{t('account_pending')}</h1>
                <p className="text-center text-gray-500 mb-6">{t('account_pending_desc')}</p>
                <button onClick={handleLogout} className="text-blue-600 font-bold">Back to Login</button>
              </div>
            ) : (
              <AuthScreen onLogin={setUser} />
            )}
          </div>
        ) : (
          <>
            {/* Main Content */}
            <div className="flex-1 overflow-hidden relative flex flex-col">
              {activeTab === 'home' && (
                  user.role === 'pt' ? (
                      <PTDashboard user={user} />
                  ) : (
                      <ClientHome user={user} onUpdateUser={setUser} />
                  )
              )}
              {activeTab === 'profile' && (
                  <ProfileScreen user={user} onUpdate={setUser} />
              )}
            </div>

            {/* MOBILE BOTTOM NAV — `md:hidden` keeps this only on mobile */}
            <div className="md:hidden h-16 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex justify-around items-center px-6 shrink-0 z-30 transition-colors duration-300">
              {navItems.map(({ id, label, icon: Icon }) => (
                <div
                  key={id}
                  onClick={() => id === 'profile' ? handleProfileClick() : setActiveTab(id)}
                  className={clsx('flex flex-col items-center gap-1 cursor-pointer transition-colors', activeTab === id ? 'text-blue-600 dark:text-cyan-400' : 'text-gray-400 dark:text-gray-500')}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-[10px] font-bold">{label}</span>
                </div>
              ))}
              <div
                onClick={handleLogout}
                className="flex flex-col items-center gap-1 cursor-pointer text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400"
              >
                <LogOut className="w-6 h-6" />
                <span className="text-[10px] font-bold">{t('tab_logout')}</span>
              </div>
            </div>
          </>
        )}

        <ReloadPrompt />
        <FloatingVideoPlayer />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <AppContent />
      </I18nProvider>
    </ThemeProvider>
  );
}
