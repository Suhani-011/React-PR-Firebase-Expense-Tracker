import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

const Navbar = () => {

  const dispatch = useDispatch();

  return (
    <div className="flex justify-between items-center px-8 py-4 bg-white/70 backdrop-blur-md shadow-md rounded-b-2xl">

      <h1 className="text-2xl font-bold text-blue-600">
        ExpenseTracker
      </h1>

      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-blue-600">Dashboard</Link>
        <Link to="/expenses" className="hover:text-blue-600">Expenses</Link>
        <Link to="/categories" className="hover:text-blue-600">Categories</Link>

        <button
          onClick={() => dispatch(logout())}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
        >
          Logout
        </button>
      </div>

    </div>
  );
};

export default Navbar;