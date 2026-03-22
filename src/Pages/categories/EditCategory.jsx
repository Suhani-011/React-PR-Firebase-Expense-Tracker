import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateCategory } from "../../features/category/categorySlice";
import { useNavigate, useParams } from "react-router-dom";

const EditCategory = () => {

  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const categories = useSelector((state) => state.category.categories);

  const [category, setCategory] = useState({
    name: "",
    description: ""
  });

  useEffect(() => {
    const existingCategory = categories.find((cat) => cat.id === id);

    if (existingCategory) {
      setCategory({
        name: existingCategory.name,
        description: existingCategory.description
      });
    }
  }, [id, categories]);

  const handleChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    await dispatch(updateCategory({
      id: id,
      name: category.name,
      description: category.description
    }));

    navigate("/categories");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100">

      <div className="w-[420px] bg-white shadow-2xl rounded-2xl p-8">

        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
          Edit Category
        </h2>

        <form onSubmit={handleUpdate} className="space-y-5">

          <input
            type="text"
            name="name"
            value={category.name}
            onChange={handleChange}
            placeholder="Category Name"
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
          />

          <textarea
            name="description"
            value={category.description}
            onChange={handleChange}
            placeholder="Description"
            rows="3"
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600"
          >
            Update Category
          </button>

        </form>

      </div>

    </div>
  );
};

export default EditCategory;