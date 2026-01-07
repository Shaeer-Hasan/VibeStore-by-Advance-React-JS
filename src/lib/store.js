import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./reducer/productSlice";
import cartReducer from "./reducer/cartSlice";
import authReducer from "./reducer/authSlice";
import notificationReducer from "./reducer/notificationSlice";

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
    notifications: notificationReducer,
  },
});
