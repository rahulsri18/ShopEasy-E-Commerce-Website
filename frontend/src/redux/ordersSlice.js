import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  allOrders: [], // For admin dashboard
  loading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    fetchOrdersStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchOrdersSuccess(state, action) {
      state.loading = false;
      state.list = action.payload;
    },
    fetchOrdersFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    fetchAllOrdersSuccess(state, action) {
      state.loading = false;
      state.allOrders = action.payload;
    },
    addOrder(state, action) {
      state.list.unshift(action.payload);
    },
  },
});

export const { 
  fetchOrdersStart, 
  fetchOrdersSuccess, 
  fetchOrdersFailure, 
  fetchAllOrdersSuccess,
  addOrder 
} = ordersSlice.actions;
export default ordersSlice.reducer;
