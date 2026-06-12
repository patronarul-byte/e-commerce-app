import { configureStore } from '@reduxjs/toolkit';
import { api } from './api';
import authReducer from '../features/auth/authSlice';
import cartUiReducer from '../features/cart/cartSlice';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    auth: authReducer,
    cartUi: cartUiReducer,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
});
