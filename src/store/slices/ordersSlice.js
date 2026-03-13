import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import orderService from '@services/orderService';
import { DEFAULT_PAGE_SIZE } from '@utils/constants';

// ─── Async thunks ─────────────────────────────────────────────────────────────

export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async (params, { rejectWithValue }) => {
    try { return await orderService.getOrders(params); }
    catch (err) { return rejectWithValue(err.message); }
  },
);

export const fetchOrder = createAsyncThunk(
  'orders/fetchOrder',
  async (id, { rejectWithValue }) => {
    try { return await orderService.getOrder(id); }
    catch (err) { return rejectWithValue(err.message); }
  },
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try { return await orderService.updateOrderStatus(id, status); }
    catch (err) { return rejectWithValue(err.message); }
  },
);

export const bulkUpdateStatus = createAsyncThunk(
  'orders/bulkUpdateStatus',
  async ({ ids, status }, { rejectWithValue }) => {
    try { return await orderService.bulkUpdateStatus(ids, status); }
    catch (err) { return rejectWithValue(err.message); }
  },
);

// ─── Initial state ────────────────────────────────────────────────────────────

const initialState = {
  items:       [],
  total:       0,
  page:        1,
  pageSize:    DEFAULT_PAGE_SIZE,
  selectedIds: [],
  filters: {
    search:   '',
    status:   '',
    dateFrom: '',
    dateTo:   '',
  },
  sort: { key: 'createdAt', dir: 'desc' },
  loading:  false,
  error:    null,
  current:  null,   // Detail view order
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setPage(state, action)     { state.page = action.payload; },
    setPageSize(state, action) { state.pageSize = action.payload; state.page = 1; },
    setFilters(state, action)  { state.filters = { ...state.filters, ...action.payload }; state.page = 1; },
    resetFilters(state)        { state.filters = initialState.filters; state.page = 1; },
    setSort(state, action)     { state.sort = action.payload; },
    setSelectedIds(state, action) { state.selectedIds = action.payload; },
    toggleSelectId(state, action) {
      const id = action.payload;
      state.selectedIds = state.selectedIds.includes(id)
        ? state.selectedIds.filter((x) => x !== id)
        : [...state.selectedIds, id];
    },
    clearSelection(state) { state.selectedIds = []; },
    clearError(state)     { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending,   (s) => { s.loading = true;  s.error = null; })
      .addCase(fetchOrders.fulfilled, (s, a) => {
        s.loading = false;
        s.items   = a.payload.items;
        s.total   = a.payload.total;
        s.page    = a.payload.page ?? s.page;
      })
      .addCase(fetchOrders.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(fetchOrder.pending,   (s) => { s.loading = true; })
      .addCase(fetchOrder.fulfilled, (s, a) => { s.loading = false; s.current = a.payload; })
      .addCase(fetchOrder.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(updateOrderStatus.fulfilled, (s, a) => {
        const idx = s.items.findIndex((o) => o.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
        if (s.current?.id === a.payload.id) s.current = a.payload;
      })

      .addCase(bulkUpdateStatus.fulfilled, (s) => {
        s.selectedIds = [];
      });
  },
});

export const {
  setPage, setPageSize, setFilters, resetFilters, setSort,
  setSelectedIds, toggleSelectId, clearSelection, clearError,
} = ordersSlice.actions;

// ─── Selectors ─────────────────────────────────────────────────────────────────

export const selectOrders      = (s) => s.orders.items;
export const selectOrdersTotal = (s) => s.orders.total;
export const selectOrdersPage  = (s) => s.orders.page;
export const selectOrdersPageSize = (s) => s.orders.pageSize;
export const selectOrdersLoading  = (s) => s.orders.loading;
export const selectOrdersFilters  = (s) => s.orders.filters;
export const selectOrdersSort     = (s) => s.orders.sort;
export const selectSelectedIds    = (s) => s.orders.selectedIds;

export default ordersSlice.reducer;

// Updated: 2023-09-18

// Updated: 2023-10-16

// Updated: 2024-01-30

// Updated: 2024-03-27

// Updated: 2024-06-05

// Updated: 2024-06-07

// Updated: 2024-06-24

// Updated: 2024-06-25

// Updated: 2024-08-19

// Updated: 2024-09-04

// Updated: 2024-09-04

// Updated: 2024-12-23

// Updated: 2025-04-18

// Updated: 2025-06-12

// Updated: 2025-08-05

// Updated: 2025-09-20

// Updated: 2025-10-16

// Updated: 2025-11-07

// Updated: 2025-12-17

// Updated: 2026-03-13
