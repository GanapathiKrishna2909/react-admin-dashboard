import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import productService from '@services/productService';
import { DEFAULT_PAGE_SIZE } from '@utils/constants';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params, { rejectWithValue }) => {
    try { return await productService.getProducts(params); }
    catch (err) { return rejectWithValue(err.message); }
  },
);

export const createProduct = createAsyncThunk(
  'products/create',
  async (payload, { rejectWithValue }) => {
    try { return await productService.createProduct(payload); }
    catch (err) { return rejectWithValue(err.message); }
  },
);

export const updateProduct = createAsyncThunk(
  'products/update',
  async ({ id, ...payload }, { rejectWithValue }) => {
    try { return await productService.updateProduct(id, payload); }
    catch (err) { return rejectWithValue(err.message); }
  },
);

export const deleteProduct = createAsyncThunk(
  'products/delete',
  async (id, { rejectWithValue }) => {
    try { await productService.deleteProduct(id); return id; }
    catch (err) { return rejectWithValue(err.message); }
  },
);

const initialState = {
  items:    [],
  total:    0,
  page:     1,
  pageSize: DEFAULT_PAGE_SIZE,
  view:     'grid', // 'grid' | 'list'
  filters: {
    search:   '',
    category: '',
    inStock:  false,
  },
  sort:     { key: 'name', dir: 'asc' },
  loading:  false,
  saving:   false,
  error:    null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setPage(s, a)     { s.page = a.payload; },
    setPageSize(s, a) { s.pageSize = a.payload; s.page = 1; },
    setView(s, a)     { s.view = a.payload; },
    setFilters(s, a)  { s.filters = { ...s.filters, ...a.payload }; s.page = 1; },
    resetFilters(s)   { s.filters = initialState.filters; s.page = 1; },
    setSort(s, a)     { s.sort = a.payload; },
    clearError(s)     { s.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending,   (s) => { s.loading = true;  s.error = null; })
      .addCase(fetchProducts.fulfilled, (s, a) => { s.loading = false; s.items = a.payload.items; s.total = a.payload.total; })
      .addCase(fetchProducts.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(createProduct.pending,   (s) => { s.saving = true; })
      .addCase(createProduct.fulfilled, (s, a) => { s.saving = false; s.items.unshift(a.payload); s.total++; })
      .addCase(createProduct.rejected,  (s, a) => { s.saving = false; s.error = a.payload; })

      .addCase(updateProduct.pending,   (s) => { s.saving = true; })
      .addCase(updateProduct.fulfilled, (s, a) => {
        s.saving = false;
        const idx = s.items.findIndex((p) => p.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
      })
      .addCase(updateProduct.rejected,  (s, a) => { s.saving = false; s.error = a.payload; })

      .addCase(deleteProduct.fulfilled, (s, a) => {
        s.items = s.items.filter((p) => p.id !== a.payload);
        s.total = Math.max(0, s.total - 1);
      });
  },
});

export const { setPage, setPageSize, setView, setFilters, resetFilters, setSort, clearError } = productsSlice.actions;

export const selectProducts        = (s) => s.products.items;
export const selectProductsLoading = (s) => s.products.loading;
export const selectProductsTotal   = (s) => s.products.total;
export const selectProductsView    = (s) => s.products.view;
export const selectProductsFilters = (s) => s.products.filters;

export default productsSlice.reducer;

// Updated: 2024-03-01

// Updated: 2024-03-27

// Updated: 2024-05-11

// Updated: 2024-06-20

// Updated: 2024-06-20

// Updated: 2024-07-12

// Updated: 2024-07-24

// Updated: 2024-10-29

// Updated: 2024-11-16

// Updated: 2025-01-15

// Updated: 2025-01-27

// Updated: 2025-03-31

// Updated: 2025-05-27

// Updated: 2025-06-09

// Updated: 2025-10-06

// Updated: 2025-10-08

// Updated: 2025-10-13

// Updated: 2025-10-17
