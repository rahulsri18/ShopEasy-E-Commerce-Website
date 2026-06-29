import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  selectedProduct: null,
  loading: false,
  error: null,
  searchQuery: '',
  categoryFilter: '',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    fetchProductsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchProductsSuccess(state, action) {
      state.loading = false;
      state.items = action.payload;
    },
    fetchProductsFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    fetchProductByIdSuccess(state, action) {
      state.loading = false;
      state.selectedProduct = action.payload;
    },
    setFilters(state, action) {
      state.searchQuery = action.payload.search || '';
      state.categoryFilter = action.payload.category || '';
    },
    addProduct(state, action) {
      state.items.push(action.payload);
    },
    updateProductInState(state, action) {
      const idx = state.items.findIndex(p => p.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = action.payload;
      }
      if (state.selectedProduct?.id === action.payload.id) {
        state.selectedProduct = action.payload;
      }
    },
    deleteProductFromState(state, action) {
      state.items = state.items.filter(p => p.id !== action.payload);
      if (state.selectedProduct?.id === action.payload) {
        state.selectedProduct = null;
      }
    },
  },
});

export const { 
  fetchProductsStart, 
  fetchProductsSuccess, 
  fetchProductsFailure, 
  fetchProductByIdSuccess, 
  setFilters,
  addProduct,
  updateProductInState,
  deleteProductFromState
} = productsSlice.actions;
export default productsSlice.reducer;
