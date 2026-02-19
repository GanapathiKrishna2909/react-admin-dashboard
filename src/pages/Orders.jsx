import React, { useState, useMemo } from 'react';
import { Download, Filter, Plus, RefreshCw, Trash2, CheckCircle } from 'lucide-react';
import Table from '@components/common/Table';
import Pagination from '@components/common/Pagination';
import SearchBar, { FilterChip } from '@components/common/SearchBar';
import { SectionHeader } from '@components/common/Card';
import Button from '@components/common/Button';
import { ConfirmModal } from '@components/common/Modal';
import { useDebounce } from '@hooks/useDebounce';
import { useClientPagination } from '@hooks/usePagination';
import { formatCurrency, formatOrderId, formatDate, formatRelativeTime } from '@utils/formatters';
import { ORDER_STATUS, ORDER_STATUS_LABELS, ORDER_STATUS_BADGE } from '@utils/constants';

// ─── Mock data ────────────────────────────────────────────────────────────────
const NAMES  = ['Sarah Miller', 'James Wilson', 'Emily Chen', 'Marcus Johnson', 'Priya Patel', 'Tom Bradley', 'Lisa Wong', 'David Kim', 'Rachel Green', 'Alex Turner'];
const STATUS_LIST = Object.values(ORDER_STATUS);

function generateOrders(count = 80) {
  return Array.from({ length: count }, (_, i) => ({
    id:        3000 + i,
    customer:  NAMES[i % NAMES.length],
    email:     `user${i}@example.com`,
    amount:    parseFloat((Math.random() * 1200 + 9.99).toFixed(2)),
    items:     Math.floor(Math.random() * 6) + 1,
    status:    STATUS_LIST[i % STATUS_LIST.length],
    createdAt: new Date(Date.now() - i * 1000 * 60 * 60 * (Math.random() * 24 + 1)),
  }));
}

const ALL_ORDERS = generateOrders(80);
const STATUS_OPTIONS = [{ value: '', label: 'All statuses' }, ...Object.entries(ORDER_STATUS_LABELS).map(([value, label]) => ({ value, label }))];

// ─── Component ────────────────────────────────────────────────────────────────

const COLUMNS = [
  { key: 'id',        header: 'Order',    sortable: true, width: '90px',
    render: (v) => <span className="font-mono text-sm font-medium text-surface-700 dark:text-surface-300">{formatOrderId(v)}</span> },
  { key: 'customer',  header: 'Customer', sortable: true,
    render: (v, row) => (
      <div>
        <p className="font-medium text-surface-800 dark:text-surface-200">{v}</p>
        <p className="text-xs text-surface-400">{row.email}</p>
      </div>
    )},
  { key: 'items',     header: 'Items',    sortable: true, align: 'center', width: '70px' },
  { key: 'amount',    header: 'Amount',   sortable: true, align: 'right',
    render: (v) => <span className="font-semibold">{formatCurrency(v)}</span> },
  { key: 'status',    header: 'Status',   sortable: true,
    render: (v) => <span className={ORDER_STATUS_BADGE[v] ?? 'badge-neutral'}>{ORDER_STATUS_LABELS[v] ?? v}</span> },
  { key: 'createdAt', header: 'Date',     sortable: true,
    render: (v) => (
      <div>
        <p className="text-surface-700 dark:text-surface-300">{formatDate(v)}</p>
        <p className="text-xs text-surface-400">{formatRelativeTime(v)}</p>
      </div>
    )},
];

export default function Orders() {
  const [search,      setSearch]      = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [sortKey,     setSortKey]     = useState('createdAt');
  const [sortDir,     setSortDir]     = useState('desc');
  const [showConfirm, setShowConfirm] = useState(false);

  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(() => {
    let data = ALL_ORDERS;
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      data = data.filter((o) => o.customer.toLowerCase().includes(q) || String(o.id).includes(q) || o.email.toLowerCase().includes(q));
    }
    if (statusFilter) data = data.filter((o) => o.status === statusFilter);
    data = [...data].sort((a, b) => {
      let va = a[sortKey], vb = b[sortKey];
      if (typeof va === 'string') va = va.toLowerCase();
      if (typeof vb === 'string') vb = vb.toLowerCase();
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return data;
  }, [debouncedSearch, statusFilter, sortKey, sortDir]);

  const { page, pageSize, totalPages, items, goToPage, changePageSize } = useClientPagination(filtered, 20);

  const handleSort = (key, dir) => { setSortKey(key); setSortDir(dir); };

  const handleSelectAll = (checked) => setSelectedIds(checked ? items.map((o) => o.id) : []);

  const handleSelectRow = (id, checked) =>
    setSelectedIds((prev) => checked ? [...prev, id] : prev.filter((x) => x !== id));

  const handleBulkDelete = () => {
    setSelectedIds([]);
    setShowConfirm(false);
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Orders"
        description={`${filtered.length.toLocaleString()} orders`}
        actions={
          <>
            <Button variant="secondary" size="sm" leftIcon={RefreshCw}>Refresh</Button>
            <Button variant="secondary" size="sm" leftIcon={Download}>Export</Button>
            <Button size="sm" leftIcon={Plus}>New order</Button>
          </>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by order, customer, email…"
          className="flex-1"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="select h-9 w-full sm:w-44"
        >
          {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* Active filter chips */}
      {(search || statusFilter) && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-surface-400 flex items-center gap-1"><Filter size={11} /> Filters:</span>
          {search       && <FilterChip label={`Search: "${search}"`} onRemove={() => setSearch('')} />}
          {statusFilter && <FilterChip label={ORDER_STATUS_LABELS[statusFilter]} onRemove={() => setStatusFilter('')} />}
        </div>
      )}

      {/* Bulk actions */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-3 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 px-4 py-2.5">
          <span className="text-sm font-medium text-primary-700 dark:text-primary-300">{selectedIds.length} selected</span>
          <div className="flex items-center gap-2 ml-auto">
            <Button size="sm" variant="secondary" leftIcon={CheckCircle}>Mark delivered</Button>
            <Button size="sm" variant="danger" leftIcon={Trash2} onClick={() => setShowConfirm(true)}>Delete</Button>
          </div>
        </div>
      )}

      {/* Table */}
      <Table
        columns={COLUMNS}
        data={items}
        sortKey={sortKey}
        sortDir={sortDir}
        onSort={handleSort}
        selectedIds={selectedIds}
        onSelectRow={handleSelectRow}
        onSelectAll={handleSelectAll}
        emptyMessage="No orders match your filters."
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={filtered.length}
        pageSize={pageSize}
        onPageChange={goToPage}
        onPageSizeChange={changePageSize}
      />

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleBulkDelete}
        title="Delete orders"
        message={`Are you sure you want to delete ${selectedIds.length} order(s)? This action cannot be undone.`}
        confirmLabel="Delete"
        danger
      />
    </div>
  );
}

// Updated: 2023-11-15

// Updated: 2023-12-03

// Updated: 2024-01-16

// Updated: 2024-02-01

// Updated: 2024-02-27

// Updated: 2024-04-16

// Updated: 2024-05-10

// Updated: 2024-05-28

// Updated: 2024-10-03

// Updated: 2024-10-29

// Updated: 2025-04-12

// Updated: 2025-05-07

// Updated: 2025-07-14

// Updated: 2025-07-28

// Updated: 2025-10-08

// Updated: 2025-12-01

// Updated: 2025-12-26

// Updated: 2026-01-21

// Updated: 2026-02-10

// Updated: 2026-02-19
