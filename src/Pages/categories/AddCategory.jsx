import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCategory, fetchCategories } from "../../features/category/categorySlice";
import { useNavigate } from "react-router-dom";

const AddCategory = () => {

  const [category, setCategory] = useState({
    name: "",
    description: ""
  });

  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await dispatch(addCategory({
      name: category.name,
      description: category.description,
      userId: user.uid
    })).unwrap();

    await dispatch(fetchCategories(user.uid));

    navigate("/categories");

  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-100">

      <div className="w-[420px] bg-white shadow-2xl rounded-2xl p-8">

        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
          Add Category
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            placeholder="Category Name"
            name="name"
            value={category.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            required
          />

          <textarea
            placeholder="Description"
            name="description"
            value={category.description}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            rows="3"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 rounded-lg text-white bg-gradient-to-r from-indigo-500 to-blue-600 hover:opacity-90"
          >
            Add Category
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddCategory;