import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE = import.meta.env.VITE_API_BASE;

const getToken = () => localStorage.getItem('token');

// ── FETCH ALL ──────────────────────────────────────────────
export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.name)  params.append('name', filters.name);
    if (filters.stock) params.append('stock', filters.stock);
    if (filters.date)  params.append('date', filters.date);

    const query = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE}/products${query}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    const data = await res.json();
    return data.data || [];
  }
);

// ── FETCH ONE ─────────────────────────────────────────────
export const fetchProductById = createAsyncThunk(
  'products/fetchOne',
  async (id) => {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    const data = await res.json();
    return data.data;
  }
);

// ── CREATE ────────────────────────────────────────────────
export const createProduct = createAsyncThunk(
  'products/create',
  async (formData) => {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` },
      body: formData,
    });
    const data = await res.json();
    return data.data;
  }
);

// ── UPDATE ────────────────────────────────────────────────
export const updateProduct = createAsyncThunk(
  'products/update',
  async ({ id, formData }) => {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${getToken()}` },
      body: formData,
    });
    const data = await res.json();
    return data.data;
  }
);

// ── DELETE ────────────────────────────────────────────────
export const deleteProduct = createAsyncThunk(
  'products/delete',
  async (id) => {
    await fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return id;
  }
);

// ── SLICE ─────────────────────────────────────────────────
const productSlice = createSlice({
  name: 'products',
  initialState: {
    list: [],
    selected: null,
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    clearMessages: (state) => {
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder

      // FETCH ALL
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
        state.error = 'Failed to fetch products';
      })

      // FETCH ONE
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchProductById.rejected, (state) => {
        state.loading = false;
        state.error = 'Failed to fetch product';
      })

      // CREATE
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
        state.success = 'Product created successfully!';
      })
      .addCase(createProduct.rejected, (state) => {
        state.loading = false;
        state.error = 'Failed to create product';
      })

      // UPDATE
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.list = state.list.map(p =>
          p._id === action.payload._id ? action.payload : p
        );
        state.success = 'Product updated successfully!';
      })
      .addCase(updateProduct.rejected, (state) => {
        state.loading = false;
        state.error = 'Failed to update product';
      })

      // DELETE
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.list = state.list.filter(p => p._id !== action.payload);
        state.success = 'Product deleted!';
      })
      .addCase(deleteProduct.rejected, (state) => {
        state.loading = false;
        state.error = 'Failed to delete product';
      });
  },
});

export const { clearMessages } = productSlice.actions;
export default productSlice.reducer;