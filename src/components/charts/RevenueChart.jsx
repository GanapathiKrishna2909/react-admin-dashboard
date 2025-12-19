import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '@utils/formatters';
import { clsx } from 'clsx';

const RANGE_OPTIONS = [
  { label: '7D',  days: 7  },
  { label: '30D', days: 30 },
  { label: '90D', days: 90 },
  { label: '1Y',  days: 365 },
];

// Generate synthetic revenue data for a given number of days
function generateRevenueData(days) {
  const data = [];
  let base = 18000;
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    base = Math.max(8000, base + (Math.random() - 0.45) * 2000);
    const prevYear = Math.max(6000, base * (0.75 + Math.random() * 0.15));
    data.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      revenue: Math.round(base),
      prevYear: Math.round(prevYear),
    });
  }
  return data;
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card p-3 shadow-modal min-w-[160px]">
      <p className="text-xs font-semibold text-surface-500 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-xs text-surface-500">{entry.name}</span>
          </div>
          <span className="text-xs font-semibold text-surface-800 dark:text-surface-200">
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function RevenueChart({ className }) {
  const [range,    setRange]    = useState(30);
  const [showPrev, setShowPrev] = useState(true);

  const data = generateRevenueData(range);
  const total    = data.reduce((s, d) => s + d.revenue, 0);
  const prevTotal = data.reduce((s, d) => s + d.prevYear, 0);
  const growth   = ((total - prevTotal) / prevTotal) * 100;
  const isUp     = growth >= 0;

  // Downsample labels for readability on large ranges
  const tickFormatter = (val, idx) => {
    if (range <= 7)  return val;
    if (range <= 30) return idx % 4  === 0 ? val : '';
    if (range <= 90) return idx % 10 === 0 ? val : '';
    return idx % 30 === 0 ? val : '';
  };

  return (
    <div className={clsx('card p-5', className)}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-50">Revenue Overview</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xl font-bold text-surface-900 dark:text-surface-50">
              {formatCurrency(total)}
            </span>
            <span className={clsx(
              'flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-full',
              isUp
                ? 'text-success-700 bg-success-50 dark:text-success-400 dark:bg-success-900/20'
                : 'text-danger-700 bg-danger-50 dark:text-danger-400 dark:bg-danger-900/20',
            )}>
              {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {Math.abs(growth).toFixed(1)}%
            </span>
            <span className="text-xs text-surface-400">vs prev. period</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1.5 text-xs text-surface-500 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showPrev}
              onChange={(e) => setShowPrev(e.target.checked)}
              className="rounded border-surface-300 text-primary-600 focus:ring-primary-500"
            />
            Previous period
          </label>
          <div className="flex rounded-lg border border-surface-200 dark:border-surface-700 overflow-hidden">
            {RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.days}
                onClick={() => setRange(opt.days)}
                className={clsx(
                  'px-2.5 py-1 text-xs font-medium transition-colors',
                  range === opt.days
                    ? 'bg-primary-600 text-white'
                    : 'text-surface-500 hover:bg-surface-50 dark:hover:bg-surface-800',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgb(226 232 240 / 0.8)" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={tickFormatter}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
            dy={6}
          />
          <YAxis
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          {showPrev && (
            <Line
              type="monotone"
              dataKey="prevYear"
              name="Prev. Period"
              stroke="#cbd5e1"
              strokeWidth={1.5}
              dot={false}
              strokeDasharray="4 3"
            />
          )}
          <Line
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke="#2563eb"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// Updated: 2023-09-09

// Updated: 2023-09-19

// Updated: 2023-10-03

// Updated: 2023-12-03

// Updated: 2023-12-04

// Updated: 2023-12-07

// Updated: 2024-01-01

// Updated: 2024-02-13

// Updated: 2024-02-22

// Updated: 2024-03-28

// Updated: 2024-04-15

// Updated: 2024-11-11

// Updated: 2024-11-13

// Updated: 2025-01-13

// Updated: 2025-02-23

// Updated: 2025-02-27

// Updated: 2025-04-28

// Updated: 2025-08-01

// Updated: 2025-09-08

// Updated: 2025-10-15

// Updated: 2025-11-03

// Updated: 2025-11-17

// Updated: 2025-12-19
