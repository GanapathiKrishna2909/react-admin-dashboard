import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { Bell, Search, Sun, Moon, ChevronDown, User, Settings, LogOut, Menu } from 'lucide-react';
import { logout, selectCurrentUser } from '@store/slices/authSlice';
import { clsx } from 'clsx';

const PAGE_TITLES = {
  '/dashboard':  'Dashboard',
  '/orders':     'Orders',
  '/products':   'Products',
  '/users':      'User Management',
  '/analytics':  'Analytics',
  '/settings':   'Settings',
};

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'order',   title: 'New order received',   body: 'Order #3841 — $249.99',        time: '2m ago',  read: false },
  { id: 2, type: 'user',    title: 'New user registered',  body: 'sarah.miller@email.com',        time: '18m ago', read: false },
  { id: 3, type: 'alert',   title: 'Low stock warning',    body: 'Wireless Headphones — 3 left',  time: '1h ago',  read: true  },
  { id: 4, type: 'system',  title: 'Backup completed',     body: 'Daily snapshot saved',          time: '3h ago',  read: true  },
];

function NotificationDot({ type }) {
  const colorMap = { order: 'bg-primary-500', user: 'bg-success-500', alert: 'bg-warning-500', system: 'bg-surface-400' };
  return <span className={clsx('mt-1.5 h-2 w-2 flex-shrink-0 rounded-full', colorMap[type] ?? 'bg-surface-400')} />;
}

export default function Header({ onMenuToggle, sidebarCollapsed }) {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const location  = useLocation();
  const user      = useSelector(selectCurrentUser);

  const [darkMode,      setDarkMode]      = useState(() => document.documentElement.classList.contains('dark'));
  const [showNotifs,    setShowNotifs]    = useState(false);
  const [showUserMenu,  setShowUserMenu]  = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const notifsRef   = useRef(null);
  const userMenuRef = useRef(null);

  const pageTitle    = PAGE_TITLES[location.pathname] ?? 'Page';
  const unreadCount  = notifications.filter((n) => !n.read).length;

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifsRef.current   && !notifsRef.current.contains(e.target))   setShowNotifs(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setShowUserMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('darkMode', String(next));
  };

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header
      className={clsx(
        'fixed top-0 right-0 z-20 flex h-16 items-center gap-4',
        'border-b border-surface-200 bg-white px-4 md:px-6',
        'dark:border-surface-700 dark:bg-surface-900',
        'transition-all duration-300',
        sidebarCollapsed ? 'left-18' : 'left-[260px]',
      )}
    >
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuToggle}
        className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-surface-100
                   dark:hover:bg-surface-800 transition-colors md:hidden"
        aria-label="Toggle menu"
      >
        <Menu size={18} className="text-surface-600 dark:text-surface-400" />
      </button>

      {/* Page title + breadcrumb */}
      <div className="flex-1 min-w-0">
        <h1 className="text-base font-semibold text-surface-900 dark:text-surface-50 truncate">
          {pageTitle}
        </h1>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1">

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="flex h-8 w-8 items-center justify-center rounded-lg
                     hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
          aria-label="Toggle dark mode"
        >
          {darkMode
            ? <Sun  size={16} className="text-warning-500" />
            : <Moon size={16} className="text-surface-500" />
          }
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifsRef}>
          <button
            onClick={() => setShowNotifs((p) => !p)}
            className="relative flex h-8 w-8 items-center justify-center rounded-lg
                       hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
            aria-label="Notifications"
          >
            <Bell size={16} className="text-surface-500 dark:text-surface-400" />
            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center
                               rounded-full bg-danger-500 text-2xs font-bold text-white leading-none">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 card shadow-modal animate-slide-in z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-surface-100 dark:border-surface-700">
                <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-50">Notifications</h3>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs text-primary-600 hover:underline">
                    Mark all read
                  </button>
                )}
              </div>
              <ul className="divide-y divide-surface-100 dark:divide-surface-700 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <li key={n.id} className={clsx('flex gap-3 px-4 py-3 hover:bg-surface-50 dark:hover:bg-surface-700/30 cursor-pointer', !n.read && 'bg-primary-50/50 dark:bg-primary-900/10')}>
                    <NotificationDot type={n.type} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-surface-800 dark:text-surface-100">{n.title}</p>
                      <p className="text-xs text-surface-500 dark:text-surface-400 truncate">{n.body}</p>
                    </div>
                    <span className="text-2xs text-surface-400 flex-shrink-0 mt-0.5">{n.time}</span>
                  </li>
                ))}
              </ul>
              <div className="px-4 py-2 border-t border-surface-100 dark:border-surface-700">
                <button className="w-full text-xs text-center text-primary-600 hover:text-primary-700 font-medium">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="relative ml-1" ref={userMenuRef}>
          <button
            onClick={() => setShowUserMenu((p) => !p)}
            className="flex items-center gap-2 rounded-lg pl-2 pr-1 py-1
                       hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
          >
            <div className="h-7 w-7 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
              <span className="text-2xs font-bold text-white">
                {user?.name?.slice(0, 2).toUpperCase() ?? 'AD'}
              </span>
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs font-semibold text-surface-800 dark:text-surface-100 leading-none">{user?.name ?? 'Admin User'}</p>
              <p className="text-2xs text-surface-400 mt-0.5">{user?.role ?? 'Administrator'}</p>
            </div>
            <ChevronDown size={14} className="text-surface-400 hidden md:block" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-52 card shadow-modal animate-slide-in z-50 py-1">
              <div className="px-4 py-2 border-b border-surface-100 dark:border-surface-700">
                <p className="text-sm font-semibold text-surface-900 dark:text-surface-50">{user?.name ?? 'Admin User'}</p>
                <p className="text-xs text-surface-400">{user?.email ?? 'admin@example.com'}</p>
              </div>
              {[
                { icon: User, label: 'View Profile', action: () => navigate('/settings') },
                { icon: Settings, label: 'Settings', action: () => navigate('/settings') },
              ].map(({ icon: Icon, label, action }) => (
                <button key={label} onClick={() => { action(); setShowUserMenu(false); }}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-surface-700
                             dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-700/50 transition-colors">
                  <Icon size={14} className="text-surface-400" />
                  {label}
                </button>
              ))}
              <div className="border-t border-surface-100 dark:border-surface-700 mt-1 pt-1">
                <button onClick={handleLogout}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-sm text-danger-600
                             dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-danger-900/20 transition-colors">
                  <LogOut size={14} />
                  Log out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

// Updated: 2023-10-02

// Updated: 2023-11-02

// Updated: 2024-01-04

// Updated: 2024-02-08

// Updated: 2024-09-16

// Updated: 2025-01-10

// Updated: 2025-08-27

// Updated: 2025-09-09

// Updated: 2025-10-07

// Updated: 2025-10-18

// Updated: 2026-01-30
