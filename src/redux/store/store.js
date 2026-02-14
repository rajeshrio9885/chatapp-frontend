import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slice/userSlice";
import chatReducer from "../slice/contactSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    contact: chatReducer,
  },
});
