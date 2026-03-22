import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserExpenses } from "../../features/expense/expenseSlice";

const Expense = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const expenses = useSelector((state) => state.expense.expenses);
  const isloading = useSelector((state) => state.expense.isloading);

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchUserExpenses(user.uid));
    }
  }, [user, dispatch]);

  if (!user) return <div className="p-10">Loading...</div>;

  return (
    <div className="min-h-screen p-10">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">Expenses</h1>

        <Link
          to="/add-expense"
          className="px-5 py-2 rounded-lg text-white bg-indigo-600"
        >
          + Add Expense
        </Link>

      </div>

      <div className="overflow-x-auto border rounded-xl">

        <table className="w-full text-left">

          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4">No.</th>
              <th className="px-6 py-4">Expense</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Date</th>
            </tr>
          </thead>

          <tbody>

            {expenses?.length > 0 ? (
              expenses.map((exp, i) => (
                <tr key={exp.id} className="border-t">
                  <td className="px-6 py-4">{i + 1}</td>
                  <td className="px-6 py-4">{exp.name}</td>
                  <td className="px-6 py-4">{exp.category}</td>
                  <td className="px-6 py-4">₹ {exp.amount}</td>
                  <td className="px-6 py-4">{exp.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-6">
                  No expenses added
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Expense;