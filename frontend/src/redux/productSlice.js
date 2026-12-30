import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "product",

  initialState: [],

  reducers: {
  
    addproduct: (state, action) => {
      state.push(action.payload);
    },

   
   
    clearproducts: () => []
  }
});

export const {
  addproduct,
  clearproducts
} = productSlice.actions;

export default productSlice.reducer;