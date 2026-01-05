import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  HelpCircle,
  Bell,
  LogOut,
} from 'lucide-react';
import { useDispatch } from 'react-redux';
import { logout } from '@store/slices/authSlice';
import { clsx } from 'clsx';

const NAV_ITEMS = [
  { label: 'Dashboard',  to: '/dashboard',  icon: LayoutDashboard },
  { label: 'Orders',     to: '/orders',     icon: ShoppingCart,   badge: 12 },
  { label: 'Products',   to: '/products',   icon: Package },
  { label: 'Users',      to: '/users',      icon: Users },
  { label: 'Analytics',  to: '/analytics',  icon: BarChart3 },
];

const BOTTOM_ITEMS = [
  { label: 'Help',       to: '/help',       icon: HelpCircle },
  { label: 'Settings',   to: '/settings',   icon: Settings },
];

export default function Sidebar({ collapsed, onToggle }) {
  const dispatch = useDispatch();
  const location = useLocation();

  const handleLogout = () => dispatch(logout());

  const NavItem = ({ item, isBottom = false }) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.to ||
      (item.to !== '/dashboard' && location.pathname.startsWith(item.to));

    return (
      <NavLink
        to={item.to}
        className={clsx(
          'nav-item group relative',
          isActive && 'active',
          collapsed && 'justify-center px-0',
        )}
        title={collapsed ? item.label : undefined}
      >
        <Icon
          size={18}
          className={clsx(
            'flex-shrink-0 transition-colors',
            isActive ? 'text-primary-600 dark:text-primary-400' : 'text-surface-400 group-hover:text-surface-700 dark:group-hover:text-surface-200',
          )}
        />
        {!collapsed && (
          <>
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className="ml-auto rounded-full bg-primary-600 px-1.5 py-0.5 text-2xs font-semibold text-white leading-none">
                {item.badge}
              </span>
            )}
          </>
        )}
        {/* Tooltip when collapsed */}
        {collapsed && (
          <span className="absolute left-full ml-3 z-50 hidden group-hover:flex items-center
                           whitespace-nowrap rounded-md bg-surface-900 dark:bg-surface-700
                           px-2.5 py-1.5 text-xs font-medium text-white shadow-lg pointer-events-none">
            {item.label}
            {item.badge && (
              <span className="ml-1.5 rounded-full bg-primary-500 px-1.5 py-0.5 text-2xs leading-none">
                {item.badge}
              </span>
            )}
          </span>
        )}
      </NavLink>
    );
  };

  return (
    <aside
      className={clsx(
        'fixed inset-y-0 left-0 z-30 flex flex-col bg-white dark:bg-surface-900',
        'border-r border-surface-200 dark:border-surface-700',
        'transition-all duration-300 ease-in-out',
        collapsed ? 'w-18' : 'w-[260px]',
      )}
    >
      {/* Logo */}
      <div className={clsx(
        'flex h-16 items-center border-b border-surface-200 dark:border-surface-700 px-4',
        collapsed ? 'justify-center' : 'gap-3',
      )}>
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary-600">
          <Zap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <p className="text-sm font-bold text-surface-900 dark:text-surface-50 leading-none">AdminDash</p>
            <p className="text-2xs text-surface-400 mt-0.5">v2.4.1</p>
          </div>
        )}
      </div>

      {/* Primary navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 space-y-1">
        {!collapsed && (
          <p className="mb-2 px-3 text-2xs font-semibold uppercase tracking-widest text-surface-400">
            Main Menu
          </p>
        )}
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.to} item={item} />
        ))}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-surface-200 dark:border-surface-700 px-3 py-3 space-y-1">
        {BOTTOM_ITEMS.map((item) => (
          <NavItem key={item.to} item={item} isBottom />
        ))}
        <button
          onClick={handleLogout}
          className={clsx(
            'nav-item w-full text-danger-600 hover:bg-danger-50 hover:text-danger-700',
            'dark:text-danger-400 dark:hover:bg-danger-900/20',
            collapsed && 'justify-center px-0',
          )}
          title={collapsed ? 'Logout' : undefined}
        >
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && <span>Log out</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 z-40 flex h-6 w-6 items-center justify-center
                   rounded-full border border-surface-200 bg-white shadow-sm
                   dark:border-surface-700 dark:bg-surface-800
                   hover:bg-surface-50 dark:hover:bg-surface-700 transition-colors"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}

// Updated: 2023-09-07

// Updated: 2023-12-18

// Updated: 2023-12-23

// Updated: 2024-03-24

// Updated: 2024-06-06

// Updated: 2024-06-29

// Updated: 2024-11-14

// Updated: 2024-12-12

// Updated: 2024-12-16

// Updated: 2025-01-02

// Updated: 2025-01-05

// Updated: 2025-01-15

// Updated: 2025-03-06

// Updated: 2025-03-06

// Updated: 2025-04-21

// Updated: 2025-04-24

// Updated: 2025-05-30

// Updated: 2025-08-08

// Updated: 2026-01-05
