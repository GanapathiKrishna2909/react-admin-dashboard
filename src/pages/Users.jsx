import React, { useState, useMemo } from 'react';
import { Plus, MoreVertical, Shield, UserCheck, UserX, Mail } from 'lucide-react';
import { SectionHeader } from '@components/common/Card';
import Button from '@components/common/Button';
import SearchBar from '@components/common/SearchBar';
import Table from '@components/common/Table';
import Pagination from '@components/common/Pagination';
import { useClientPagination } from '@hooks/usePagination';
import { useDebounce } from '@hooks/useDebounce';
import { formatDate, formatRelativeTime } from '@utils/formatters';
import { USER_ROLE, USER_ROLE_LABELS } from '@utils/constants';
import { clsx } from 'clsx';

const FIRST = ['James', 'Sarah', 'Emily', 'Marcus', 'Priya', 'Tom', 'Lisa', 'David', 'Rachel', 'Alex', 'Jordan', 'Morgan'];
const LAST  = ['Wilson', 'Miller', 'Chen', 'Johnson', 'Patel', 'Bradley', 'Wong', 'Kim', 'Green', 'Turner', 'Casey', 'Rivera'];
const ROLES = Object.values(USER_ROLE);

function generateUsers(count = 60) {
  return Array.from({ length: count }, (_, i) => {
    const first = FIRST[i % FIRST.length];
    const last  = LAST[i % LAST.length];
    return {
      id:        `U${String(i + 1).padStart(4, '0')}`,
      name:      `${first} ${last}`,
      email:     `${first.toLowerCase()}.${last.toLowerCase()}${i > 11 ? i : ''}@example.com`,
      role:      ROLES[i % ROLES.length],
      active:    Math.random() > 0.15,
      lastLogin: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 30),
      createdAt: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 365),
      orders:    Math.floor(Math.random() * 50),
    };
  });
}

const ALL_USERS = generateUsers(60);

const ROLE_BADGE = {
  [USER_ROLE.ADMIN]:   'badge-danger',
  [USER_ROLE.MANAGER]: 'badge-primary',
  [USER_ROLE.ANALYST]: 'badge-warning',
  [USER_ROLE.SUPPORT]: 'badge-neutral',
  [USER_ROLE.VIEWER]:  'badge-neutral',
};

export default function Users() {
  const [search,     setSearch]     = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(() => {
    let data = ALL_USERS;
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      data = data.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.id.toLowerCase().includes(q));
    }
    if (roleFilter) data = data.filter((u) => u.role === roleFilter);
    return data;
  }, [debouncedSearch, roleFilter]);

  const { page, pageSize, totalPages, items, goToPage, changePageSize } = useClientPagination(filtered, 20);

  const columns = [
    {
      key: 'name', header: 'User', sortable: true,
      render: (v, row) => (
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-primary-700 dark:text-primary-300">
              {v.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <p className="font-medium text-surface-800 dark:text-surface-200">{v}</p>
            <p className="text-xs text-surface-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role', header: 'Role',
      render: (v) => (
        <span className={clsx('badge', ROLE_BADGE[v] ?? 'badge-neutral')}>
          {USER_ROLE_LABELS[v] ?? v}
        </span>
      ),
    },
    {
      key: 'active', header: 'Status',
      render: (v) => (
        <span className={v ? 'badge-success' : 'badge-neutral'}>
          {v ? 'Active' : 'Inactive'}
        </span>
      ),
    },
    {
      key: 'orders', header: 'Orders', align: 'center',
      render: (v) => <span className="font-medium">{v}</span>,
    },
    {
      key: 'lastLogin', header: 'Last Login',
      render: (v) => (
        <div>
          <p className="text-surface-700 dark:text-surface-300">{formatDate(v)}</p>
          <p className="text-xs text-surface-400">{formatRelativeTime(v)}</p>
        </div>
      ),
    },
    {
      key: 'id', header: 'Actions', align: 'right',
      render: (_, row) => (
        <div className="flex items-center justify-end gap-1">
          <button className="flex h-7 w-7 items-center justify-center rounded hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-400 hover:text-surface-700 transition-colors" title="Send email">
            <Mail size={13} />
          </button>
          <button className="flex h-7 w-7 items-center justify-center rounded hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-400 hover:text-surface-700 transition-colors" title={row.active ? 'Deactivate' : 'Activate'}>
            {row.active ? <UserX size={13} /> : <UserCheck size={13} />}
          </button>
          <button className="flex h-7 w-7 items-center justify-center rounded hover:bg-surface-100 dark:hover:bg-surface-700 text-surface-400 hover:text-surface-700 transition-colors" title="More options">
            <MoreVertical size={13} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <SectionHeader
        title="User Management"
        description={`${filtered.length} users`}
        actions={
          <Button size="sm" leftIcon={Plus}>Invite user</Button>
        }
      />

      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, ID…"
          className="flex-1"
        />
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="select h-9 w-full sm:w-44">
          <option value="">All roles</option>
          {Object.entries(USER_ROLE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total users',    value: ALL_USERS.length },
          { label: 'Active',         value: ALL_USERS.filter((u) => u.active).length },
          { label: 'Administrators', value: ALL_USERS.filter((u) => u.role === USER_ROLE.ADMIN).length },
          { label: 'Inactive',       value: ALL_USERS.filter((u) => !u.active).length },
        ].map(({ label, value }) => (
          <div key={label} className="card p-3 text-center">
            <p className="text-xl font-bold text-surface-900 dark:text-surface-50">{value}</p>
            <p className="text-xs text-surface-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <Table
        columns={columns}
        data={items}
        selectedIds={selectedIds}
        onSelectRow={(id, checked) => setSelectedIds((prev) => checked ? [...prev, id] : prev.filter((x) => x !== id))}
        onSelectAll={(checked) => setSelectedIds(checked ? items.map((u) => u.id) : [])}
        emptyMessage="No users match your search."
        rowKey="id"
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={filtered.length}
        pageSize={pageSize}
        onPageChange={goToPage}
        onPageSizeChange={changePageSize}
      />
    </div>
  );
}

// Updated: 2023-10-17

// Updated: 2023-12-01

// Updated: 2023-12-07

// Updated: 2023-12-13

// Updated: 2023-12-27

// Updated: 2023-12-27

// Updated: 2024-01-23

// Updated: 2024-02-12

// Updated: 2024-03-01

// Updated: 2024-03-18

// Updated: 2024-03-19

// Updated: 2024-05-15

// Updated: 2024-09-03

// Updated: 2024-10-11

// Updated: 2024-10-14

// Updated: 2024-10-17

// Updated: 2025-01-24

// Updated: 2025-03-27

// Updated: 2025-07-16

// Updated: 2025-07-22

// Updated: 2025-09-23

// Updated: 2025-10-14

// Updated: 2025-11-08

// Updated: 2025-11-17

// Updated: 2025-12-19

// Updated: 2026-01-20

// Updated: 2026-02-06
