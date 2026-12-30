
import { createSlice } from "@reduxjs/toolkit";

const customerslice = createSlice({
  name: 'customer',

   initialState: {
    _id: "",
    name: "",
    email: "",
    phone: ""
  },

  reducers: {

    customerdetails: (state, action) => {
      return action.payload;
    }

  }

});

export const { customerdetails } = customerslice.actions;

export default customerslice.reducer;
