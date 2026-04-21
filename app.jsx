import { configureStore } from "@reduxjs/toolkit";
import savedReducer from "./savedSlice";

export const store = configureStore({
  reducer: {
    saved: savedReducer,
  },
});

// localStorage persistence
store.subscribe(() => {
  try {
    localStorage.setItem(
      "foodfacts-saved",
      JSON.stringify(store.getState().saved.items)
    );
  } catch {}
});