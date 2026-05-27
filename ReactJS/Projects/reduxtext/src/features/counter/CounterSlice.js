import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1; // Fixed increment logic
    },
    dincrement: (state) => {
      state.count -= 1; // Fixed decrement logic
    },
    reset : (state)=>{
        state.count=0
    },
    incrementbyvalue : (state,action)=>{
        state.count += (action.payload)
      }
  }

});

export const { increment, dincrement,reset,incrementbyvalue } = counterSlice.actions;

export default counterSlice.reducer;
