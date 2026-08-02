import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from "@reduxjs/toolkit";

import api from "../../services/api";

const postsAdapter = createEntityAdapter();

const initialState = postsAdapter.getInitialState({
  status: "idle",
  error: null,
});

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async () => {
    const response = await api.get("/posts");
    return response.data.slice(0, 10);
  }
);

const postSlice = createSlice({
  name: "posts",
  initialState,

  reducers: {

    addPost: postsAdapter.addOne,

    updatePost: postsAdapter.updateOne,

    deletePost: postsAdapter.removeOne,

  },

  extraReducers: (builder) => {

    builder

      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading";
      })

      .addCase(fetchPosts.fulfilled, (state, action) => {

        state.status = "succeeded";

        postsAdapter.setAll(state, action.payload);

      })

      .addCase(fetchPosts.rejected, (state) => {

        state.status = "failed";

      });

  },

});

export const {

  addPost,

  updatePost,

  deletePost,

} = postSlice.actions;

export default postSlice.reducer;

export const {

  selectAll: selectAllPosts,

  selectById: selectPostById,

} = postsAdapter.getSelectors(
  (state) => state.posts
);