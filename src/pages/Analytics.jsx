import React, { useState } from 'react';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Download, Calendar } from 'lucide-react';
import { SectionHeader, MetricCard } from '@components/common/Card';
import Button from '@components/common/Button';
import { formatCurrency, formatNumberCompact } from '@utils/formatters';
import { DATE_RANGE_LABELS } from '@utils/constants';
import { clsx } from 'clsx';

// Generate cohort retention data
function genRetention() {
  const cohorts = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  return cohorts.map((month, i) => ({
    cohort: month,
    users: Math.floor(Math.random() * 800 + 200),
    weeks: Array.from({ length: 8 - i }, (_, w) =>
      Math.max(5, Math.round(100 * Math.pow(0.65 + Math.random() * 0.1, w + 1))),
    ),
  }));
}

// Generate funnel data
const FUNNEL = [
  { stage: 'Visitors',     count: 48230 },
  { stage: 'Product view', count: 21840 },
  { stage: 'Add to cart',  count: 9320  },
  { stage: 'Checkout',     count: 5180  },
  { stage: 'Purchase',     count: 3214  },
];

// Session source data
const SOURCES = [
  { name: 'Organic Search', sessions: 18420, pct: 38.2 },
  { name: 'Direct',         sessions: 12340, pct: 25.6 },
  { name: 'Social Media',   sessions: 8910,  pct: 18.5 },
  { name: 'Email',          sessions: 5230,  pct: 10.9 },
  { name: 'Paid Ads',       sessions: 3320,  pct: 6.9  },
];

const SOURCE_COLORS = ['#2563eb', '#7c3aed', '#0891b2', '#059669', '#d97706'];

// Daily traffic for area chart
const TRAFFIC = Array.from({ length: 30 }, (_, i) => ({
  day: `Day ${i + 1}`,
  sessions: Math.floor(Math.random() * 3000 + 800),
  pageviews: Math.floor(Math.random() * 8000 + 2000),
  bounces:   Math.floor(Math.random() * 1500 + 400),
}));

const KPIS = [
  { title: 'Total Sessions',   value: '48.2K', change: 14.3, iconColor: 'primary'  },
  { title: 'Avg. Session',     value: '3m 42s', change: 8.1,  iconColor: 'success' },
  { title: 'Bounce Rate',      value: '38.2%', change: -3.4, iconColor: 'warning'  },
  { title: 'Goal Completions', value: '3,214', change: 21.7, iconColor: 'primary'  },
];

function ChartCard({ title, subtitle, children, actions }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-50">{title}</h3>
          {subtitle && <p className="text-xs text-surface-400 mt-0.5">{subtitle}</p>}
        </div>
        {actions}
      </div>
      {children}
    </div>
  );
}

export default function Analytics() {
  const [dateRange, setDateRange] = useState('last_30_days');
  const cohorts = genRetention();
  const maxFunnel = FUNNEL[0].count;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Analytics"
        description="Detailed traffic, conversion, and cohort analysis"
        actions={
          <>
            <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="select h-9 w-44">
              {Object.entries(DATE_RANGE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            <Button size="sm" variant="secondary" leftIcon={Download}>Export</Button>
          </>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {KPIS.map((k) => <MetricCard key={k.title} {...k} changeLabel="vs last period" />)}
      </div>

      {/* Traffic area chart */}
      <ChartCard title="Session & Pageview Traffic" subtitle="Daily sessions vs pageviews">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={TRAFFIC} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="sessions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#2563eb" stopOpacity={0.12} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="pageviews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(226 232 240 / 0.8)" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} interval={4} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={36} tickFormatter={(v) => formatNumberCompact(v)} />
            <Tooltip />
            <Legend iconType="circle" iconSize={8} />
            <Area type="monotone" dataKey="sessions"  stroke="#2563eb" fill="url(#sessions)"  strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="pageviews" stroke="#7c3aed" fill="url(#pageviews)" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Conversion funnel */}
        <ChartCard title="Conversion Funnel" subtitle="Visitor → Purchase funnel">
          <div className="space-y-2.5 mt-2">
            {FUNNEL.map((stage, idx) => {
              const pct = (stage.count / maxFunnel * 100).toFixed(1);
              const dropPct = idx > 0 ? (100 - stage.count / FUNNEL[idx - 1].count * 100).toFixed(1) : null;
              return (
                <div key={stage.stage}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-surface-700 dark:text-surface-300">{stage.stage}</span>
                    <div className="flex items-center gap-2">
                      {dropPct && <span className="text-xs text-danger-500">-{dropPct}%</span>}
                      <span className="text-xs font-semibold text-surface-800 dark:text-surface-200">{stage.count.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-6 rounded-lg bg-surface-100 dark:bg-surface-700 overflow-hidden">
                    <div
                      className="h-full rounded-lg bg-primary-500 transition-all duration-500 flex items-center justify-end pr-2"
                      style={{ width: `${pct}%` }}
                    >
                      <span className="text-2xs font-bold text-white">{pct}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ChartCard>

        {/* Traffic sources */}
        <ChartCard title="Traffic Sources" subtitle="Sessions by acquisition channel">
          <div className="space-y-3 mt-2">
            {SOURCES.map((s, idx) => (
              <div key={s.name}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: SOURCE_COLORS[idx] }} />
                    <span className="text-xs font-medium text-surface-700 dark:text-surface-300">{s.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-surface-400">{s.sessions.toLocaleString()}</span>
                    <span className="text-xs font-semibold text-surface-700 dark:text-surface-300 w-10 text-right">{s.pct}%</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-surface-100 dark:bg-surface-700 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${s.pct}%`, backgroundColor: SOURCE_COLORS[idx] }} />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Retention heatmap */}
      <ChartCard title="Cohort Retention" subtitle="% of users active by week after first session">
        <div className="overflow-x-auto">
          <table className="w-full text-xs mt-2">
            <thead>
              <tr>
                <th className="text-left py-1 pr-3 text-surface-500 font-medium">Cohort</th>
                <th className="text-center py-1 px-2 text-surface-500 font-medium">Size</th>
                {['Wk 1','Wk 2','Wk 3','Wk 4','Wk 5','Wk 6','Wk 7','Wk 8'].map((w) => (
                  <th key={w} className="text-center py-1 px-2 text-surface-500 font-medium">{w}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cohorts.map((row) => (
                <tr key={row.cohort}>
                  <td className="py-1.5 pr-3 font-medium text-surface-700 dark:text-surface-300">{row.cohort}</td>
                  <td className="py-1.5 px-2 text-center text-surface-500">{row.users}</td>
                  {row.weeks.map((pct, wi) => (
                    <td key={wi} className="py-1.5 px-2 text-center">
                      <span
                        className="inline-block px-1.5 py-0.5 rounded font-medium text-white"
                        style={{
                          backgroundColor: `rgba(37, 99, 235, ${Math.min(1, pct / 100 + 0.1)})`,
                          fontSize: '10px',
                        }}
                      >
                        {pct}%
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}

// Updated: 2023-11-02

// Updated: 2023-11-13

// Updated: 2024-01-04

// Updated: 2024-01-11

// Updated: 2024-05-30

// Updated: 2024-07-02

// Updated: 2024-07-11

// Updated: 2024-08-29

// Updated: 2024-12-07

// Updated: 2024-12-08

// Updated: 2025-02-24

// Updated: 2025-03-27

// Updated: 2025-04-27

// Updated: 2025-05-23

// Updated: 2025-07-14

// Updated: 2025-07-31

// Updated: 2025-10-10

// Updated: 2026-01-05
