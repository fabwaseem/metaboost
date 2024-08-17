// store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import userReducer, { initializeUser } from "./slices/userSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
  },
});

store.dispatch(initializeUser());

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
