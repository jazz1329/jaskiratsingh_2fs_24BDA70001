import { createSelector } from "@reduxjs/toolkit";
import { selectAllPosts } from "../features/posts/postSlice";

export const selectTotalPosts = createSelector(
  [selectAllPosts],
  (posts) => posts.length
);