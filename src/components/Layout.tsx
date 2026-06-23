import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, AlertTriangle, BookOpen, Users, WifiOff, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const { networkStatus, sosDetails, offlineMessages } = useApp();

  const navItems = [
    { name: 'Home', path: '/', icon: Home, id: 'nav-link-home', mobileId: 'nav-link-mobile-home' },
    { name: 'Alerts', path: '/alerts', icon: AlertTriangle, id: 'nav-link-alerts', mobileId: 'nav-link-mobile-alerts' },
    { name: 'Guide', path: '/guide', icon: BookOpen, id: 'nav-link-guide', mobileId: 'nav-link-mobile-guide' },
    { name: 'Contacts', path: '/contacts', icon: Users, id: 'nav-link-contacts', mobileId: 'nav-link-mobile-contacts' },
  ];

  const desktopExtraItems = [
    { name: 'SOS', path: '/sos', icon: Shield, id: 'nav-link-sos', highlight: true },
    { name: 'Offline Msg', path: '/offline', icon: WifiOff, id: 'nav-link-offline' },
  ];

  const isRouteActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Header - Desktop View */}
      <header className="sticky top-0 z-40 border-b border-gray-200 shadow-sm backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2" id="nav-brand-logo">
            <div className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Shield className="w-6 h-6 animate-pulse" />
            </div>
            <div className="flex items-center">
              <h1 className="text-xl font-extrabold tracking-tight text-gray-900">
                Rescue<span className="text-brand-blue">IQ</span>
              </h1>
              {sosDetails.active && (
                <span className="ml-2 px-2 py-0.5 text-xs font-semibold bg-red-100 text-red-600 rounded-full animate-pulse border border-red-200">
                  SOS ACTIVE
                </span>
              )}
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                id={item.id}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isRouteActive(item.path)
                    ? 'bg-blue-50 text-brand-blue'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <item.icon className={`w-4.5 h-4.5 ${isRouteActive(item.path) ? 'text-brand-blue font-bold' : ''}`} />
                {item.name}
              </Link>
            ))}

            {desktopExtraItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                id={item.id}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  item.highlight
                    ? sosDetails.active
                      ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30 animate-pulse'
                      : 'bg-brand-red hover:bg-brand-red-hover text-white shadow-md shadow-red-500/20'
                    : isRouteActive(item.path)
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-4.5 h-4.5" />
                {item.name}
              </Link>
            ))}
          </nav>

          {/* System Indicators (Desktop Only) */}
          <div className="hidden md:flex items-center gap-3">
            {/* Internet Status Badge */}
            <div 
              id="status-indicator-internet"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
                networkStatus.internet 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                  : 'bg-red-50 text-brand-red border-red-200'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${networkStatus.internet ? 'bg-brand-green' : 'bg-brand-red animate-ping'}`} />
              {networkStatus.internet ? 'Internet Connected' : 'Offline Mode'}
            </div>
            
            {/* Quick Actions (SOS Trigger indicator) */}
            <Link 
              to="/offline" 
              id="nav-link-status-sync"
              className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full relative"
              title="Offline Messaging"
            >
              <WifiOff className="w-5 h-5" />
              {offlineMessages.some(m => m.status === 'Pending') && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-red rounded-full border-2 border-white animate-pulse" />
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Network Offline Alert Banner */}
      {!networkStatus.internet && (
        <div id="offline-alert-banner" className="bg-red-50 border-b border-red-200 px-4 py-2.5 text-center text-xs sm:text-sm text-brand-red font-semibold flex items-center justify-center gap-2 animate-pulse">
          <WifiOff className="w-4 h-4" />
          <span>Offline Communication active. Emergency messages will be sent via SMS Fallback or Bluetooth Mesh.</span>
          <Link to="/offline" className="underline hover:text-brand-red-hover ml-1 font-bold">View Message Queue</Link>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8">
        {children}
      </main>

      {/* Bottom Navigation - Mobile View */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-gray-200 px-6 py-2.5 flex justify-between items-center shadow-lg">
        {navItems.map((item) => {
          const active = isRouteActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              id={item.mobileId}
              className="flex flex-col items-center gap-1.5 flex-1 relative py-1"
            >
              <div className={`p-1.5 rounded-xl transition-all duration-300 ${
                active 
                  ? 'bg-blue-50 text-brand-blue scale-110' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}>
                <item.icon className="w-6.5 h-6.5 stroke-2" />
              </div>
              <span className={`text-[10px] font-bold tracking-wide uppercase transition-colors duration-300 ${
                active ? 'text-brand-blue font-extrabold' : 'text-gray-400'
              }`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
