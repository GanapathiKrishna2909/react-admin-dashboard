import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DollarSign, ShoppingCart, Users, TrendingUp, ArrowRight, Package, Clock } from 'lucide-react';
import { MetricCard, SectionHeader } from '@components/common/Card';
import RevenueChart from '@components/charts/RevenueChart';
import OrdersBarChart from '@components/charts/OrdersBarChart';
import PieChart from '@components/charts/PieChart';
import { fetchDashboardStats, selectDashboardStats, selectDashboardLoading } from '@store/slices/dashboardSlice';
import { formatCurrency, formatOrderId, formatRelativeTime } from '@utils/formatters';
import { ORDER_STATUS_BADGE } from '@utils/constants';
import { clsx } from 'clsx';

// Synthetic recent orders for the activity feed
const RECENT_ORDERS = [
  { id: 3841, customer: 'Sarah Miller',   amount: 249.99, status: 'delivered', createdAt: new Date(Date.now() - 1000 * 60 * 4)   },
  { id: 3840, customer: 'James Wilson',   amount: 89.50,  status: 'processing', createdAt: new Date(Date.now() - 1000 * 60 * 18)  },
  { id: 3839, customer: 'Emily Chen',     amount: 1249.0, status: 'shipped',   createdAt: new Date(Date.now() - 1000 * 60 * 45)  },
  { id: 3838, customer: 'Marcus Johnson', amount: 34.99,  status: 'pending',   createdAt: new Date(Date.now() - 1000 * 60 * 112) },
  { id: 3837, customer: 'Priya Patel',    amount: 599.00, status: 'delivered', createdAt: new Date(Date.now() - 1000 * 60 * 200) },
  { id: 3836, customer: 'Tom Bradley',    amount: 179.95, status: 'cancelled', createdAt: new Date(Date.now() - 1000 * 60 * 290) },
];

const TOP_PRODUCTS = [
  { name: 'Wireless Noise-Cancelling Headphones', sales: 284, revenue: 56516,  trend: 12.4 },
  { name: 'Ultra-Slim Laptop Stand',              sales: 371, revenue: 18178,  trend: 8.1  },
  { name: 'Mechanical Gaming Keyboard',           sales: 196, revenue: 29204,  trend: -3.2 },
  { name: 'USB-C Hub (7-in-1)',                   sales: 442, revenue: 30940,  trend: 21.5 },
  { name: 'Smart LED Desk Lamp',                  sales: 167, revenue: 10019,  trend: 4.7  },
];

export default function Dashboard() {
  const dispatch = useDispatch();
  const stats    = useSelector(selectDashboardStats);
  const loading  = useSelector(selectDashboardLoading);

  useEffect(() => {
    dispatch(fetchDashboardStats('last_30_days'));
  }, [dispatch]);

  const kpis = [
    { title: 'Total Revenue',   value: formatCurrency(stats.totalRevenue?.value),   change: stats.totalRevenue?.change,   icon: DollarSign,   iconColor: 'primary' },
    { title: 'Total Orders',    value: stats.totalOrders?.value?.toLocaleString(),   change: stats.totalOrders?.change,    icon: ShoppingCart, iconColor: 'success' },
    { title: 'Active Users',    value: stats.activeUsers?.value?.toLocaleString(),   change: stats.activeUsers?.change,    icon: Users,        iconColor: 'warning' },
    { title: 'Conversion Rate', value: `${stats.conversionRate?.value ?? 0}%`,       change: stats.conversionRate?.change, icon: TrendingUp,   iconColor: 'danger'  },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Dashboard"
        description="Overview of your store's performance for the last 30 days"
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <MetricCard key={kpi.title} {...kpi} changeLabel="vs last period" loading={loading} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <RevenueChart className="xl:col-span-2" />
        <PieChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <OrdersBarChart />

        {/* Top products */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-50">Top Products</h3>
            <button className="text-xs text-primary-600 hover:underline flex items-center gap-1">
              View all <ArrowRight size={11} />
            </button>
          </div>
          <ol className="space-y-3">
            {TOP_PRODUCTS.map((p, idx) => (
              <li key={p.name} className="flex items-center gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full
                                 bg-surface-100 dark:bg-surface-700 text-xs font-bold text-surface-500">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-surface-800 dark:text-surface-200 truncate">{p.name}</p>
                  <p className="text-xs text-surface-400">{p.sales.toLocaleString()} sold</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-semibold text-surface-800 dark:text-surface-200">{formatCurrency(p.revenue)}</p>
                  <p className={clsx('text-xs font-medium', p.trend >= 0 ? 'text-success-600' : 'text-danger-600')}>
                    {p.trend >= 0 ? '+' : ''}{p.trend}%
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Recent orders */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-surface-900 dark:text-surface-50">Recent Orders</h3>
          <button className="text-xs text-primary-600 hover:underline flex items-center gap-1">
            View all orders <ArrowRight size={11} />
          </button>
        </div>
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_ORDERS.map((order) => (
                <tr key={order.id}>
                  <td className="font-mono text-surface-600 dark:text-surface-400 font-medium">
                    {formatOrderId(order.id)}
                  </td>
                  <td className="font-medium text-surface-800 dark:text-surface-200">{order.customer}</td>
                  <td className="font-semibold">{formatCurrency(order.amount)}</td>
                  <td>
                    <span className={ORDER_STATUS_BADGE[order.status]}>
                      {order.status}
                    </span>
                  </td>
                  <td className="text-surface-400 text-xs">
                    <div className="flex items-center gap-1">
                      <Clock size={11} />
                      {formatRelativeTime(order.createdAt)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Updated: 2023-10-05

// Updated: 2023-12-06

// Updated: 2024-01-11

// Updated: 2024-03-04

// Updated: 2024-04-16

// Updated: 2024-05-23

// Updated: 2024-08-01

// Updated: 2024-08-20

// Updated: 2024-11-14

// Updated: 2024-12-05

// Updated: 2025-08-20

// Updated: 2025-09-26

// Updated: 2025-09-29

// Updated: 2025-12-10

// Updated: 2026-02-25
