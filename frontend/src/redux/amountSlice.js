
import { createSlice } from "@reduxjs/toolkit";

const amountSlice = createSlice({
  name: 'amount',

  initialState: 0,

  reducers: {

    Totalamount: (state, action) => {
      return action.payload;
    }

  }

});

export const { Totalamount } = amountSlice.actions;

export default amountSlice.reducer;
