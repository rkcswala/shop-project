import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./cartSlice";
import amountReducer from "./amountSlice";
import customerReducer from "./customerSlice";
import productReducer from "./productSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    amount: amountReducer,
    customer: customerReducer,
    product: productReducer
  }
});

export default store;