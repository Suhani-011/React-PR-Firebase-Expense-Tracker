import { Route, Routes, Navigate } from "react-router-dom";
import Protectedroutes from "./Components/Protectedroutes";

import Login from "./Pages/auth/Login";
import Signup from "./Pages/auth/Signup";
import ForgotPassword from "./Pages/auth/ForgotPassword";

import Categories from "./Pages/categories/Categories";
import AddCategory from "./Pages/categories/AddCategory";
import EditCategory from "./Pages/categories/EditCategory";
//
import Expense from "./Pages/expense/Expense";
import AddExpense from "./Pages/expense/AddExpense";

import Dashboard from "./Pages/layout/dashboard";
import Layout from "./Pages/layout/layout";

const App = () => {

  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" />} />

      {/* PUBLIC */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* PROTECTED */}
      <Route
        path="/app"
        element={
          <Protectedroutes>
            <Layout />
          </Protectedroutes>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="expenses" element={<Expense />} />
        <Route path="add-expense" element={<AddExpense />} />
        <Route path="categories" element={<Categories />} />
        <Route path="add-category" element={<AddCategory />} />
        <Route path="edit-category/:id" element={<EditCategory />} />
      </Route>

    </Routes>
  );
};

export default App;