import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slides/couterSildes";
export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
