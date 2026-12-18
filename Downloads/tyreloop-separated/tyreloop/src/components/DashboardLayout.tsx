import React, { useState } from 'react';
import { Logo } from './Logo';
import { RouteId } from '../types';

export const SIDEBAR_ITEMS: { id: RouteId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'stockyard', label: 'Stockyard AI' },
  { id: 'tyres', label: 'Tyre Marketplace' },
  { id: 'materials', label: 'Materials Marketplace' },
  { id: 'recycler', label: 'Recycler Operations' },
  { id: 'logistics', label: 'Logistics' },
  { id: 'citizen', label: 'Citizen Reports' },
  { id: 'guard', label: 'TyreGuard' },
  { id: 'trace', label: 'Traceability' },
  { id: 'settings', label: 'Settings' },
];

interface DashboardLayoutProps {
  activeRoute: RouteId;
  demoMode: boolean;
  notificationsCount: number;
  onNavigate: (route: RouteId) => void;
  onToggleDemo: () => void;
  onOpenNotifications: () => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  activeRoute,
  demoMode,
  notificationsCount,
  onNavigate,
  onToggleDemo,
  onOpenNotifications,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const currentTitle = SIDEBAR_ITEMS.find((item) => item.id === activeRoute)?.label || 'Overview';

  const handleNav = (route: RouteId) => {
    setSidebarOpen(false);
    onNavigate(route);
  };

  return (
    <div className="app">
      <nav className={`side${sidebarOpen ? ' open' : ''}`} aria-label="Main">
        <Logo light onClick={() => handleNav('home')} />
        <div style={{ marginTop: '0.8rem' }}>
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.id}
              className={item.id === activeRoute ? 'on' : ''}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <div>
        <div className="top">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              className="btn o s burger"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Menu"
            >
              Menu
            </button>
            <Logo onClick={() => handleNav('home')} />
            {demoMode && <span className="chip w">Demo mode</span>}
          </span>

          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <button className="btn o s" onClick={onToggleDemo}>
              {demoMode ? 'Exit demo' : 'Demo mode'}
            </button>
            <button className="btn o s" onClick={onOpenNotifications}>
              Notifications <span id="bc">{notificationsCount}</span>
            </button>
          </span>
        </div>

        <div className="main">
          <div className="pb">
            <span className="rc" aria-hidden="true">♻︎</span>
            <h1>{currentTitle}</h1>
            <p>
              <a onClick={() => handleNav('home')}>Home</a> › {currentTitle}
            </p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};
