
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',

  initialState: [],

  reducers: {

    
    addtocart: (state, action) => {
      const product = action.payload;

      const existing = state.find(
        (item) => item._id === product._id
      );

      if (existing) {
        existing.quantity += product.quantity || 1;
      } else {
        state.push({
          ...product,
          quantity: product.quantity || 1
        });
      }
    },


    increase: (state, action) => {
      const item = state.find(
        (item) => item._id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // DECREASE QUANTITY
    decrease: (state, action) => {
      const item = state.find(
        (item) => item._id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // DELETE ITEM
    deleteitem: (state, action) => {
      return state.filter(
        (item) => item._id !== action.payload
      );
    },

    // CLEAR CART
    clearcart: () => {
      return [];
    }

  }
});

export const {
  addtocart,
  increase,
  decrease,
  deleteitem,
  clearcart
} = cartSlice.actions;

export default cartSlice.reducer;
