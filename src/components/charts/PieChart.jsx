import React, { useState } from 'react';
import {
  PieChart as RechartsPie,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Sector,
} from 'recharts';
import { clsx } from 'clsx';

const COLORS = ['#2563eb', '#7c3aed', '#0891b2', '#059669', '#d97706', '#e11d48'];

const DEFAULT_DATA = [
  { name: 'Electronics',   value: 34.2 },
  { name: 'Clothing',      value: 22.7 },
  { name: 'Home & Garden', value: 16.1 },
  { name: 'Sports',        value: 11.4 },
  { name: 'Books',         value: 8.9  },
  { name: 'Other',         value: 6.7  },
];

const renderActiveShape = (props) => {
  const {
    cx, cy, innerRadius, outerRadius, startAngle, endAngle,
    fill, payload, value,
  } = props;

  return (
    <g>
      <text x={cx} y={cy - 10} textAnchor="middle" fill={fill} className="text-sm font-bold">
        {payload.name}
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="#64748b" fontSize={13} fontWeight={600}>
        {value}%
      </text>
      <Sector
        cx={cx} cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx} cy={cy}
        innerRadius={outerRadius + 12}
        outerRadius={outerRadius + 14}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="card p-2.5 shadow-modal">
      <p className="text-xs font-semibold text-surface-800 dark:text-surface-200">{d.name}</p>
      <p className="text-xs text-surface-500">{d.value}% of revenue</p>
    </div>
  );
};

export default function PieChart({ data = DEFAULT_DATA, title = 'Revenue by Category', className }) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className={clsx('card p-5', className)}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-50">{title}</h3>
          <p className="text-xs text-surface-400 mt-0.5">By percentage of total revenue</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-4">
        <div className="w-full lg:w-1/2 h-52">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsPie>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                dataKey="value"
                activeIndex={activeIdx}
                activeShape={renderActiveShape}
                onMouseEnter={(_, idx) => setActiveIdx(idx)}
              >
                {data.map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} strokeWidth={0} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </RechartsPie>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="w-full lg:w-1/2 space-y-2">
          {data.map((entry, idx) => (
            <button
              key={entry.name}
              className={clsx(
                'flex items-center gap-2.5 w-full rounded-lg p-2 text-left transition-colors',
                activeIdx === idx
                  ? 'bg-surface-100 dark:bg-surface-700/50'
                  : 'hover:bg-surface-50 dark:hover:bg-surface-800/50',
              )}
              onMouseEnter={() => setActiveIdx(idx)}
            >
              <span
                className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLORS[idx % COLORS.length] }}
              />
              <span className="flex-1 text-xs text-surface-600 dark:text-surface-400">{entry.name}</span>
              <div className="text-right">
                <span className="text-xs font-semibold text-surface-800 dark:text-surface-200">{entry.value}%</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Updated: 2023-09-14

// Updated: 2023-12-13

// Updated: 2023-12-15

// Updated: 2023-12-18

// Updated: 2024-02-19

// Updated: 2024-04-12

// Updated: 2024-04-29

// Updated: 2024-07-14

// Updated: 2024-09-17

// Updated: 2024-12-11

// Updated: 2025-01-31

// Updated: 2025-02-25

// Updated: 2025-03-02

// Updated: 2025-05-29

// Updated: 2025-10-10

// Updated: 2025-10-14

// Updated: 2025-11-05

// Updated: 2025-12-22
