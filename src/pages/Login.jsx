import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Zap, AlertCircle } from 'lucide-react';
import { useAuth } from '@hooks/useAuth';
import { RULES } from '@utils/validators';
import { clsx } from 'clsx';

export default function Login() {
  const { login, loading, error, clearError } = useAuth();
  const [showPass, setShowPass] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { email: 'admin@example.com', password: 'password', rememberMe: false } });

  const onSubmit = async (data) => {
    clearError();
    await login(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-surface-50 via-primary-50/30 to-surface-100 dark:from-surface-950 dark:via-surface-900 dark:to-surface-950 px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600 mb-4 shadow-lg">
            <Zap size={24} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Welcome back</h1>
          <p className="mt-1 text-sm text-surface-500">Sign in to your AdminDash account</p>
        </div>

        <div className="card p-8">
          {/* Error alert */}
          {error && (
            <div className="mb-4 flex items-start gap-2.5 rounded-lg border border-danger-200 bg-danger-50 dark:bg-danger-900/20 dark:border-danger-800 px-3.5 py-3">
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0 text-danger-600 dark:text-danger-400" />
              <p className="text-sm text-danger-700 dark:text-danger-300">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            {/* Email */}
            <div>
              <label className="label" htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className={clsx('input', errors.email && 'border-danger-500 focus:border-danger-500 focus:ring-danger-500')}
                {...register('email', RULES.email)}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-danger-600 dark:text-danger-400">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="label mb-0" htmlFor="password">Password</label>
                <button type="button" className="text-xs text-primary-600 hover:underline">
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  className={clsx('input pr-10', errors.password && 'border-danger-500 focus:border-danger-500 focus:ring-danger-500')}
                  {...register('password', RULES.password)}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-danger-600 dark:text-danger-400">{errors.password.message}</p>
              )}
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                className="rounded border-surface-300 text-primary-600 focus:ring-primary-500"
                {...register('rememberMe')}
              />
              <span className="text-sm text-surface-600 dark:text-surface-400">Remember me for 30 days</span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-md btn-primary w-full mt-2"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          {/* Demo hint */}
          <p className="mt-5 text-center text-xs text-surface-400">
            Demo credentials pre-filled · Any password accepted
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-surface-400">
          © {new Date().getFullYear()} AdminDash · All rights reserved
        </p>
      </div>
    </div>
  );
}

// Updated: 2023-09-14

// Updated: 2023-09-22

// Updated: 2023-10-02

// Updated: 2023-12-06

// Updated: 2023-12-29

// Updated: 2024-03-12

// Updated: 2024-07-15

// Updated: 2024-09-02

// Updated: 2024-09-10

// Updated: 2024-11-08

// Updated: 2024-11-08

// Updated: 2025-01-09

// Updated: 2025-06-09

// Updated: 2025-06-09

// Updated: 2025-09-22

// Updated: 2026-01-20

// Updated: 2026-02-04
