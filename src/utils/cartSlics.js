import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    //item: ['pizza', 'Burger'],
    item: [],
  },
  reducer: {
    addItem: (state, action) => {
      //mutating the state here
      state.item.push(action.payload);
    },
    removeItem: (state, action) => {
      state.item.pop();
    },
    clearcart: (state, action) => {
      state.item.length = 0;
    },
  },
});

export const { addItem, removeItem, clearcart } = cartSlice.actions;
export default cartSlice.reducer;
