import { useState, useEffect } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function JobCategories() {
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/job-category/"
      );

      setCategories(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const createCategory = async () => {
    try {

      await axios.post(
        "http://127.0.0.1:8000/job-category/create",
        {
          category_name: categoryName,
          description: description
        }
      );

      setCategoryName("");
      setDescription("");

      fetchCategories();

      alert("Category Created Successfully");

    } catch (error) {

      console.log(error);
      alert("Failed to Create Category");

    }
  };

  const deleteCategory = async (id) => {
    try {

      await axios.delete(
        `http://127.0.0.1:8000/job-category/${id}`
      );

      fetchCategories();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-orange-600 via-red-500 to-pink-500 text-white p-8 shadow-xl">
        <h1 className="text-5xl font-bold">
          Job Categories
        </h1>

        <p className="mt-2 text-lg">
          Manage job categories across the platform.
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6 mb-8">

          <h2 className="text-3xl font-bold mb-6">
            Create Category
          </h2>

          <input
            type="text"
            placeholder="Category Name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            className="w-full border p-4 rounded-xl mb-4"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-4 rounded-xl"
            rows="4"
          />

          <button
            onClick={createCategory}
            className="mt-6 bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl"
          >
            Create Category
          </button>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {categories.map((category) => (

            <div
              key={category.id}
              className="bg-white rounded-3xl shadow-lg p-6"
            >

              <h3 className="text-2xl font-bold">
                {category.category_name}
              </h3>

              <p className="mt-3 text-gray-600">
                {category.description}
              </p>

              <button
                onClick={() => deleteCategory(category.id)}
                className="mt-6 bg-red-600 text-white px-4 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default JobCategories;