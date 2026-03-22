import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchCategories } from "../../features/category/categorySlice";
import { addExpense } from "../../features/expense/expenseSlice";

const AddExpense = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const categories = useSelector((state) => state.category.categories);

  const [expense, setExpense] = useState({
    name: "",
    category: "",
    categoryId: "",
    amount: "",
    date: ""
  });

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchCategories(user.uid));
    }
  }, [user]);

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value
    });
  };

  const handleCategoryChange = (e) => {

    const selectedCategory = categories?.find(
      (cat) => cat.id === e.target.value
    );

    if (!selectedCategory) return;

    setExpense({
      ...expense,
      categoryId: selectedCategory.id,
      category: selectedCategory.name
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    try {

      const expenseData = {
        ...expense,
        amount: Number(expense.amount),
        userId: user.uid
      };

      await dispatch(addExpense(expenseData)).unwrap();

      navigate("/expenses");

    } catch (err) {
      console.log(err);
    }
  };

  if (!user) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">

      <div className="w-[420px] bg-white p-8 rounded-2xl shadow-xl">

        <h2 className="text-2xl font-semibold text-center mb-6">
          Add Expense
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            placeholder="Expense Name"
            value={expense.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          <select
            value={expense.categoryId}
            onChange={handleCategoryChange}
            className="w-full px-4 py-2 border rounded-lg"
            required
          >
            <option value="">Select Category</option>

            {categories?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={expense.amount}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          <input
            type="date"
            name="date"
            value={expense.date}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          <button className="w-full py-2 bg-indigo-600 text-white rounded-lg">
            Add Expense
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddExpense;