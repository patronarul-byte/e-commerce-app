import { createSlice } from '@reduxjs/toolkit';

// Lightweight UI-only slice (drawer open state). Cart data lives in RTK Query.
const cartSlice = createSlice({
  name: 'cartUi',
  initialState: { drawerOpen: false },
  reducers: {
    toggleCartDrawer: (state, { payload }) => {
      state.drawerOpen = payload ?? !state.drawerOpen;
    },
  },
});

export const { toggleCartDrawer } = cartSlice.actions;
export default cartSlice.reducer;
