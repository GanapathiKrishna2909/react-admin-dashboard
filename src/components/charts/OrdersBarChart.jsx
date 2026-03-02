import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from 'recharts';
import { clsx } from 'clsx';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function generateWeeklyData() {
  return DAYS.map((day) => ({
    label: day,
    completed: Math.floor(Math.random() * 120 + 40),
    pending:   Math.floor(Math.random() * 40  + 5),
    cancelled: Math.floor(Math.random() * 15  + 1),
  }));
}

function generateMonthlyData() {
  return MONTHS.map((month) => ({
    label: month,
    completed: Math.floor(Math.random() * 900 + 400),
    pending:   Math.floor(Math.random() * 200 + 50),
    cancelled: Math.floor(Math.random() * 80  + 10),
  }));
}

const STATUS_COLORS = {
  completed: '#2563eb',
  pending:   '#f59e0b',
  cancelled: '#f43f5e',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const total = payload.reduce((s, p) => s + (p.value || 0), 0);
  return (
    <div className="card p-3 shadow-modal min-w-[150px]">
      <p className="text-xs font-semibold text-surface-500 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 mb-0.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: entry.fill }} />
            <span className="text-xs text-surface-500 capitalize">{entry.dataKey}</span>
          </div>
          <span className="text-xs font-semibold text-surface-800 dark:text-surface-200">{entry.value}</span>
        </div>
      ))}
      <div className="mt-1.5 pt-1.5 border-t border-surface-100 dark:border-surface-700 flex justify-between">
        <span className="text-xs text-surface-500">Total</span>
        <span className="text-xs font-bold text-surface-800 dark:text-surface-200">{total}</span>
      </div>
    </div>
  );
};

export default function OrdersBarChart({ className }) {
  const [view, setView] = useState('weekly');
  const data = view === 'weekly' ? generateWeeklyData() : generateMonthlyData();

  const totals = data.reduce(
    (acc, d) => ({
      completed: acc.completed + d.completed,
      pending:   acc.pending   + d.pending,
      cancelled: acc.cancelled + d.cancelled,
    }),
    { completed: 0, pending: 0, cancelled: 0 },
  );

  return (
    <div className={clsx('card p-5', className)}>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-50">Orders by Status</h3>
          <p className="text-xs text-surface-400 mt-0.5">
            {totals.completed + totals.pending + totals.cancelled} total orders this {view === 'weekly' ? 'week' : 'year'}
          </p>
        </div>

        {/* Status legend + view toggle */}
        <div className="flex flex-col items-end gap-2">
          <div className="flex rounded-lg border border-surface-200 dark:border-surface-700 overflow-hidden">
            {['weekly', 'monthly'].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={clsx(
                  'px-3 py-1 text-xs font-medium capitalize transition-colors',
                  view === v
                    ? 'bg-primary-600 text-white'
                    : 'text-surface-500 hover:bg-surface-50 dark:hover:bg-surface-800',
                )}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {Object.entries(STATUS_COLORS).map(([key, color]) => (
              <div key={key} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: color }} />
                <span className="text-xs text-surface-500 capitalize">{key}</span>
                <span className="text-xs font-semibold text-surface-700 dark:text-surface-300">
                  {totals[key].toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barCategoryGap="30%" margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgb(226 232 240 / 0.8)" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
            dy={6}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
            width={30}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgb(241 245 249 / 0.6)' }} />
          <Bar dataKey="completed" stackId="a" fill={STATUS_COLORS.completed} radius={[0, 0, 0, 0]} />
          <Bar dataKey="pending"   stackId="a" fill={STATUS_COLORS.pending}   radius={[0, 0, 0, 0]} />
          <Bar dataKey="cancelled" stackId="a" fill={STATUS_COLORS.cancelled} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// Updated: 2023-10-25

// Updated: 2023-12-11

// Updated: 2024-01-06

// Updated: 2024-05-10

// Updated: 2024-05-17

// Updated: 2024-08-05

// Updated: 2024-09-16

// Updated: 2025-02-04

// Updated: 2025-03-12

// Updated: 2025-10-28

// Updated: 2025-12-30

// Updated: 2026-02-06

// Updated: 2026-02-09

// Updated: 2026-03-02
