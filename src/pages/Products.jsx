import React, { useState, useMemo } from 'react';
import { Plus, Grid3X3, List, Edit2, Trash2, Package, Star } from 'lucide-react';
import { SectionHeader } from '@components/common/Card';
import Button, { ButtonGroup } from '@components/common/Button';
import SearchBar from '@components/common/SearchBar';
import Table from '@components/common/Table';
import Pagination from '@components/common/Pagination';
import { ConfirmModal } from '@components/common/Modal';
import { useClientPagination } from '@hooks/usePagination';
import { useDebounce } from '@hooks/useDebounce';
import { formatCurrency } from '@utils/formatters';
import { PRODUCT_CATEGORIES } from '@utils/constants';
import { clsx } from 'clsx';

// ─── Mock data ────────────────────────────────────────────────────────────────
function generateProducts(count = 48) {
  const items = [
    'Wireless Headphones', 'USB-C Hub', 'Laptop Stand', 'Mechanical Keyboard', 'Smart Lamp',
    'Webcam Pro', 'Monitor Arm', 'Charging Pad', 'Mouse Pad XL', 'Portable SSD',
  ];
  return Array.from({ length: count }, (_, i) => ({
    id:       `P${String(i + 1).padStart(4, '0')}`,
    name:     `${items[i % items.length]} ${['Pro', 'Max', 'Lite', 'Elite', 'Plus'][Math.floor(i / items.length) % 5]}`,
    category: PRODUCT_CATEGORIES[i % PRODUCT_CATEGORIES.length],
    price:    parseFloat((Math.random() * 400 + 9.99).toFixed(2)),
    stock:    Math.floor(Math.random() * 200),
    rating:   parseFloat((3.5 + Math.random() * 1.5).toFixed(1)),
    sales:    Math.floor(Math.random() * 500 + 10),
    active:   Math.random() > 0.15,
    image:    `https://picsum.photos/seed/${i + 10}/200/200`,
  }));
}

const ALL_PRODUCTS = generateProducts(48);

// ─── Grid card ────────────────────────────────────────────────────────────────
function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="card p-0 overflow-hidden hover:shadow-card-hover transition-shadow group">
      <div className="relative h-40 bg-surface-100 dark:bg-surface-700 flex items-center justify-center overflow-hidden">
        <div className="h-20 w-20 rounded-xl bg-surface-200 dark:bg-surface-600 flex items-center justify-center">
          <Package size={28} className="text-surface-400" />
        </div>
        {!product.active && (
          <span className="absolute top-2 left-2 badge badge-neutral">Inactive</span>
        )}
        {product.stock <= 10 && (
          <span className="absolute top-2 right-2 badge badge-danger">{product.stock === 0 ? 'Out of stock' : `${product.stock} left`}</span>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button onClick={() => onEdit(product)} className="btn-sm btn-primary shadow-lg">Edit</button>
        </div>
      </div>
      <div className="p-3">
        <p className="font-medium text-surface-800 dark:text-surface-200 text-sm truncate">{product.name}</p>
        <p className="text-xs text-surface-400 mt-0.5">{product.category}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="font-bold text-surface-900 dark:text-surface-50">{formatCurrency(product.price)}</span>
          <div className="flex items-center gap-1 text-xs text-warning-500">
            <Star size={11} fill="currentColor" />
            <span className="text-surface-500">{product.rating}</span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-surface-400">{product.stock} in stock</span>
          <span className="text-xs text-surface-400">{product.sales} sold</span>
        </div>
      </div>
    </div>
  );
}

const LIST_COLUMNS = [
  { key: 'id',       header: 'SKU',      width: '90px',   render: (v) => <span className="font-mono text-xs text-surface-500">{v}</span> },
  { key: 'name',     header: 'Product',  sortable: true,  render: (v, row) => (
    <div>
      <p className="font-medium text-surface-800 dark:text-surface-200">{v}</p>
      <p className="text-xs text-surface-400">{row.category}</p>
    </div>
  )},
  { key: 'price',    header: 'Price',    sortable: true, align: 'right', render: (v) => <span className="font-semibold">{formatCurrency(v)}</span> },
  { key: 'stock',    header: 'Stock',    sortable: true, align: 'center', render: (v) => (
    <span className={clsx('font-medium', v === 0 ? 'text-danger-600' : v <= 10 ? 'text-warning-600' : 'text-surface-700 dark:text-surface-300')}>{v}</span>
  )},
  { key: 'sales',    header: 'Sales',    sortable: true, align: 'right', render: (v) => v.toLocaleString() },
  { key: 'active',   header: 'Status',   render: (v) => <span className={v ? 'badge-success' : 'badge-neutral'}>{v ? 'Active' : 'Inactive'}</span> },
];

export default function Products() {
  const [view,        setView]        = useState('grid');
  const [search,      setSearch]      = useState('');
  const [category,    setCategory]    = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(() => {
    let data = ALL_PRODUCTS;
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      data = data.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
    }
    if (category) data = data.filter((p) => p.category === category);
    return data;
  }, [debouncedSearch, category]);

  const { page, pageSize, totalPages, items, goToPage, changePageSize } = useClientPagination(filtered, view === 'grid' ? 24 : 20);

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Products"
        description={`${filtered.length} products`}
        actions={
          <>
            <ButtonGroup
              options={[{ value: 'grid', label: <Grid3X3 size={14} /> }, { value: 'list', label: <List size={14} /> }]}
              value={view}
              onChange={setView}
            />
            <Button size="sm" leftIcon={Plus}>Add product</Button>
          </>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          className="flex-1"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="select h-9 w-full sm:w-52">
          <option value="">All categories</option>
          {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Grid or list view */}
      {view === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {items.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onEdit={(prod) => console.log('edit', prod)}
              onDelete={(prod) => setDeleteTarget(prod)}
            />
          ))}
        </div>
      ) : (
        <Table
          columns={LIST_COLUMNS}
          data={items}
          emptyMessage="No products found."
        />
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        totalItems={filtered.length}
        pageSize={pageSize}
        onPageChange={goToPage}
        onPageSizeChange={changePageSize}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => setDeleteTarget(null)}
        title="Delete product"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This cannot be undone.`}
        confirmLabel="Delete product"
        danger
      />
    </div>
  );
}

// Updated: 2023-09-18

// Updated: 2023-10-09

// Updated: 2023-11-07

// Updated: 2023-11-07

// Updated: 2024-01-18

// Updated: 2024-11-22

// Updated: 2025-01-23

// Updated: 2025-02-12

// Updated: 2025-04-08

// Updated: 2025-04-23

// Updated: 2025-06-17

// Updated: 2025-09-16

// Updated: 2025-09-17

// Updated: 2025-09-17

// Updated: 2025-10-05

// Updated: 2025-11-04

// Updated: 2025-11-06

// Updated: 2025-11-11

// Updated: 2025-12-04

// Updated: 2025-12-30

// Updated: 2026-01-21

// Updated: 2026-01-26

// Updated: 2026-02-13

// Updated: 2026-03-02
