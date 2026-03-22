import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteCategory, fetchCategories } from "../../features/category/categorySlice";

const Categories = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const cat = useSelector((state) => state.category.categories);

  useEffect(() => {
  if (user?.uid) {
    dispatch(fetchCategories(user.uid));
  }
}, [user, dispatch]);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "⚠️ Are you sure you want to delete this category?\n\nAll related expenses will also be deleted."
    );

    if (confirmDelete) {
      dispatch(deleteCategory(id));
    }
  };

  return (
    <div>


      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-10">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold text-gray-800">
            Categories
          </h1>

          <Link
            to="/add-category"
            className="px-5 py-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600"
          >
            + Add Category
          </Link>

        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <table className="w-full text-left">

            <thead className="bg-indigo-50 text-gray-700">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Category Name</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>

              {cat.length > 0 ? (
                cat.map((category, index) => (
                  <tr key={category.id} className="border-t hover:bg-gray-50">

                    <td className="px-6 py-4">{index + 1}</td>

                    <td className="px-6 py-4 font-medium">
                      {category.name}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {category.description}
                    </td>

                    <td className="px-6 py-4 flex gap-3">

                      <button
                        onClick={() => navigate(`/edit-category/${category.id}`)}
                        className="px-3 py-1 rounded-md bg-blue-100 text-blue-600 hover:bg-blue-200"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(category.id)}
                        className="px-3 py-1 rounded-md bg-red-100 text-red-600 hover:bg-red-200"
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-400">
                    No categories found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Categories;