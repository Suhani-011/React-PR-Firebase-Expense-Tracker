import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import categoryReducer from "../features/category/categorySlice";
import expenseReducer from "../features/expense/expenseSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    category: categoryReducer,
    expense: expenseReducer
  }
});