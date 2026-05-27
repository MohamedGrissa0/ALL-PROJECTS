import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: JSON.parse(localStorage.getItem('posts')) || [],
};

export const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    addPost: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem('posts', JSON.stringify(state.items));
    },
    deletePost: (state, action) => {
      state.items = state.items.filter(item => item._id !== action.payload._id);
      localStorage.setItem('posts', JSON.stringify(state.items));
    },
    addLike: (state, action) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index].like += 1; // Assuming 'like' exists in the item object
        localStorage.setItem('posts', JSON.stringify(state.items));
      }
    },
  },
});

export const { addPost, deletePost, addLike } = postSlice.actions;

export default postSlice.reducer;
