import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filters",
  initialState: {
    search: "",
    category: "all",
    maxPrice: 1000,
    sort: "recommended",
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setMaxPrice: (state, action) => {
      state.maxPrice = action.payload;
    },

    setSort: (state, action) => {
      state.sort = action.payload;
    },

    resetFilters: (state) => {
      state.search = "";
      state.category = "all";
      state.maxPrice = 1000;
      state.sort = "recommended";
    },
  },
});

export const {
  setSearch,
  setCategory,
  setMaxPrice,
  setSort,
  resetFilters,
} = filterSlice.actions;

export default filterSlice.reducer;