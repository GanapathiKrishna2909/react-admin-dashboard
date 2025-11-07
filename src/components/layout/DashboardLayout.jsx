import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { clsx } from 'clsx';

const SIDEBAR_COLLAPSED_KEY = 'sidebarCollapsed';

export default function DashboardLayout() {
  const [collapsed,      setCollapsed]      = useState(() => {
    try { return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true'; }
    catch { return false; }
  });
  const [mobileOpen,     setMobileOpen]     = useState(false);

  // Persist collapsed state
  useEffect(() => {
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(collapsed));
  }, [collapsed]);

  // Close mobile menu on resize
  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950">
      {/* Sidebar (desktop) */}
      <div className="hidden md:block">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((p) => !p)} />
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <div
        className={clsx(
          'fixed inset-y-0 left-0 z-30 md:hidden transition-transform duration-300',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <Sidebar collapsed={false} onToggle={() => setMobileOpen(false)} />
      </div>

      {/* Main content area */}
      <div
        className={clsx(
          'flex flex-col min-h-screen transition-all duration-300',
          // Desktop offset for sidebar
          'md:pl-[260px]',
          collapsed && 'md:pl-18',
        )}
      >
        <Header
          onMenuToggle={() => setMobileOpen((p) => !p)}
          sidebarCollapsed={collapsed}
        />

        {/* Page content */}
        <main className="flex-1 pt-16">
          <div className="p-4 md:p-6 lg:p-8 max-w-screen-2xl mx-auto animate-in">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="px-4 md:px-6 lg:px-8 py-4 border-t border-surface-200 dark:border-surface-800">
          <p className="text-xs text-surface-400">
            © {new Date().getFullYear()} AdminDash. All rights reserved. &nbsp;·&nbsp;
            <span>v2.4.1</span>
          </p>
        </footer>
      </div>
    </div>
  );
}

// Updated: 2023-10-24

// Updated: 2023-11-09

// Updated: 2024-02-19

// Updated: 2024-02-23

// Updated: 2024-05-25

// Updated: 2024-06-12

// Updated: 2024-06-16

// Updated: 2024-09-30

// Updated: 2024-10-01

// Updated: 2024-11-22

// Updated: 2024-12-05

// Updated: 2024-12-23

// Updated: 2025-02-27

// Updated: 2025-03-21

// Updated: 2025-04-14

// Updated: 2025-05-07

// Updated: 2025-06-06

// Updated: 2025-06-24

// Updated: 2025-07-05

// Updated: 2025-09-08

// Updated: 2025-09-23

// Updated: 2025-09-24

// Updated: 2025-11-07
