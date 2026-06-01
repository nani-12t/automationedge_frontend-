import { configureStore } from "@reduxjs/toolkit";
import pointsTableReducer from "./pointsTableSlice";


const store = configureStore({
  reducer: {
    pointsTable: pointsTableReducer,

  },
});

export default store;
