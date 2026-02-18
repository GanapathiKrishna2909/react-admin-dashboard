import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { User, Bell, Shield, Key, Globe, Moon, Save, Eye, EyeOff, Copy, RefreshCw } from 'lucide-react';
import { SectionHeader } from '@components/common/Card';
import Button from '@components/common/Button';
import { RULES } from '@utils/validators';
import { clsx } from 'clsx';

const TABS = [
  { id: 'profile',  label: 'Profile',      icon: User    },
  { id: 'notifs',   label: 'Notifications', icon: Bell    },
  { id: 'security', label: 'Security',      icon: Shield  },
  { id: 'api',      label: 'API Keys',      icon: Key     },
];

function FormField({ label, error, children, hint }) {
  return (
    <div>
      {label && <label className="label">{label}</label>}
      {children}
      {hint  && <p className="mt-1 text-xs text-surface-400">{hint}</p>}
      {error && <p className="mt-1 text-xs text-danger-600 dark:text-danger-400">{error}</p>}
    </div>
  );
}

const MOCK_KEYS = [
  { id: 'k1', name: 'Production API key', key: 'sk_live_xKp9...f4Rm', created: '2024-11-12', lastUsed: '2 hours ago' },
  { id: 'k2', name: 'Development key',    key: 'sk_test_aB2c...k9Qw', created: '2024-09-03', lastUsed: '5 days ago'  },
];

export default function Settings() {
  const [activeTab,  setActiveTab]  = useState('profile');
  const [showPass,   setShowPass]   = useState(false);
  const [saving,     setSaving]     = useState(false);
  const [saved,      setSaved]      = useState(false);

  const notifState = {
    emailOrders:   useState(true),
    emailMarketing: useState(false),
    emailSecurity: useState(true),
    pushOrders:    useState(true),
    pushUpdates:   useState(false),
  };

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: 'Admin User', email: 'admin@example.com', role: 'Administrator', timezone: 'America/New_York', bio: '' },
  });

  const onSave = async (data) => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Settings" description="Manage your account and application preferences" />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar tabs */}
        <nav className="lg:w-52 flex-shrink-0">
          <ul className="space-y-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={clsx(
                      'nav-item w-full',
                      activeTab === tab.id && 'active',
                    )}
                  >
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Tab content */}
        <div className="flex-1 min-w-0">
          {/* Profile */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSubmit(onSave)} className="card p-6 space-y-5">
              <h3 className="text-base font-semibold text-surface-900 dark:text-surface-50 mb-4">Profile Information</h3>

              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-white">AU</span>
                </div>
                <div>
                  <Button size="sm" variant="secondary" type="button">Change photo</Button>
                  <p className="mt-1 text-xs text-surface-400">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label="Full name" error={errors.name?.message}>
                  <input className={clsx('input', errors.name && 'border-danger-500')} {...register('name', RULES.name)} />
                </FormField>
                <FormField label="Email address" error={errors.email?.message}>
                  <input type="email" className={clsx('input', errors.email && 'border-danger-500')} {...register('email', RULES.email)} />
                </FormField>
                <FormField label="Role">
                  <input className="input bg-surface-50 dark:bg-surface-700 cursor-not-allowed" {...register('role')} disabled />
                </FormField>
                <FormField label="Timezone">
                  <select className="select" {...register('timezone')}>
                    {['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'Europe/London', 'Europe/Paris', 'Asia/Tokyo'].map((tz) => (
                      <option key={tz} value={tz}>{tz}</option>
                    ))}
                  </select>
                </FormField>
              </div>

              <FormField label="Bio" hint="Brief description for your profile. Max 200 characters.">
                <textarea
                  rows={3}
                  placeholder="Tell us about yourself…"
                  className="input resize-none"
                  {...register('bio', { maxLength: { value: 200, message: 'Maximum 200 characters' } })}
                />
              </FormField>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-surface-100 dark:border-surface-700">
                {saved && <span className="text-sm text-success-600">Changes saved!</span>}
                <Button type="submit" size="sm" loading={saving} leftIcon={Save}>Save changes</Button>
              </div>
            </form>
          )}

          {/* Notifications */}
          {activeTab === 'notifs' && (
            <div className="card p-6 space-y-6">
              <h3 className="text-base font-semibold text-surface-900 dark:text-surface-50">Notification Preferences</h3>
              {[
                { key: 'emailOrders',    label: 'New orders',         desc: 'Get notified when a new order is placed',   channel: 'Email' },
                { key: 'emailMarketing', label: 'Marketing updates',  desc: 'Product news and feature announcements',    channel: 'Email' },
                { key: 'emailSecurity',  label: 'Security alerts',    desc: 'Login attempts and account changes',        channel: 'Email' },
                { key: 'pushOrders',     label: 'Order updates',      desc: 'Status changes on orders',                  channel: 'Push'  },
                { key: 'pushUpdates',    label: 'System updates',     desc: 'App maintenance and update notifications',  channel: 'Push'  },
              ].map((item) => {
                const [checked, setChecked] = notifState[item.key];
                return (
                  <div key={item.key} className="flex items-start justify-between gap-4 py-3 border-b border-surface-100 dark:border-surface-700 last:border-0">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-surface-800 dark:text-surface-200">{item.label}</span>
                        <span className="badge-neutral text-2xs">{item.channel}</span>
                      </div>
                      <p className="text-xs text-surface-400 mt-0.5">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setChecked(!checked)}
                      className={clsx(
                        'relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent',
                        'transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                        checked ? 'bg-primary-600' : 'bg-surface-200 dark:bg-surface-600',
                      )}
                      role="switch"
                      aria-checked={checked}
                    >
                      <span className={clsx('pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transition duration-200 ease-in-out', checked ? 'translate-x-4' : 'translate-x-0')} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Security */}
          {activeTab === 'security' && (
            <div className="space-y-4">
              <div className="card p-6 space-y-4">
                <h3 className="text-base font-semibold text-surface-900 dark:text-surface-50">Change Password</h3>
                <FormField label="Current password">
                  <div className="relative">
                    <input type={showPass ? 'text' : 'password'} className="input pr-9" placeholder="Enter current password" />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400">
                      {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </FormField>
                <FormField label="New password" hint="Minimum 8 characters, with uppercase, number, and symbol">
                  <input type="password" className="input" placeholder="New password" />
                </FormField>
                <FormField label="Confirm new password">
                  <input type="password" className="input" placeholder="Confirm new password" />
                </FormField>
                <Button size="sm" leftIcon={Shield}>Update password</Button>
              </div>

              <div className="card p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-50">Two-Factor Authentication</h3>
                    <p className="text-xs text-surface-400 mt-1">Add an extra layer of security to your account using an authenticator app.</p>
                  </div>
                  <span className="badge-neutral">Disabled</span>
                </div>
                <Button size="sm" variant="secondary" className="mt-4">Enable 2FA</Button>
              </div>
            </div>
          )}

          {/* API Keys */}
          {activeTab === 'api' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-surface-500">Manage API keys for programmatic access.</p>
                <Button size="sm" leftIcon={Key}>Create new key</Button>
              </div>
              {MOCK_KEYS.map((k) => (
                <div key={k.id} className="card p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-surface-800 dark:text-surface-200">{k.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-xs font-mono text-surface-500 bg-surface-100 dark:bg-surface-700 rounded px-2 py-0.5">{k.key}</code>
                        <button className="text-surface-400 hover:text-surface-600" title="Copy key"><Copy size={12} /></button>
                      </div>
                      <p className="text-xs text-surface-400 mt-1">Created {k.created} · Last used {k.lastUsed}</p>
                    </div>
                    <Button size="sm" variant="danger">Revoke</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Updated: 2023-10-06

// Updated: 2023-12-01

// Updated: 2024-01-19

// Updated: 2024-01-23

// Updated: 2024-02-21

// Updated: 2024-04-19

// Updated: 2024-05-13

// Updated: 2024-07-29

// Updated: 2024-08-15

// Updated: 2024-09-09

// Updated: 2025-01-26

// Updated: 2025-04-15

// Updated: 2025-05-16

// Updated: 2025-06-23

// Updated: 2025-10-30

// Updated: 2026-02-18
