import { createSlice } from "@reduxjs/toolkit";


const pointsTableSlice = createSlice({
  name: "pointsTable",
  initialState: {
    teams: [],
    loading: false,
    searchQuery: "",
    sortBy: "points",
  },
  reducers: {

    setTeams: (state, action) => {
      state.teams = action.payload;
    },

    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setTeams, setSearchQuery, setSortBy, setLoading } = pointsTableSlice.actions;

export default pointsTableSlice.reducer;
