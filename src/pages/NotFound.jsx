import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';
import Button from '@components/common/Button';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-50 dark:bg-surface-950 px-4">
      <div className="text-center max-w-md">
        {/* Large 404 visual */}
        <div className="relative mb-8 select-none">
          <p className="text-[120px] sm:text-[160px] font-black text-surface-100 dark:text-surface-800 leading-none tracking-tighter">
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-2xl bg-white dark:bg-surface-800 shadow-card border border-surface-200 dark:border-surface-700 p-4">
              <Search size={28} className="text-surface-400" />
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50 mb-2">
          Page not found
        </h1>
        <p className="text-surface-500 text-sm mb-8 text-balance">
          The page you're looking for doesn't exist or has been moved. Double-check the URL, or head back to the dashboard.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="secondary"
            leftIcon={ArrowLeft}
            onClick={() => navigate(-1)}
          >
            Go back
          </Button>
          <Button
            leftIcon={Home}
            onClick={() => navigate('/dashboard')}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}

// Updated: 2023-11-08

// Updated: 2023-11-10

// Updated: 2023-12-15

// Updated: 2024-02-22

// Updated: 2024-04-15

// Updated: 2024-07-09

// Updated: 2024-07-24

// Updated: 2024-08-19

// Updated: 2024-09-20

// Updated: 2025-02-12

// Updated: 2025-03-18

// Updated: 2025-09-08

// Updated: 2025-12-15

// Updated: 2026-01-30
