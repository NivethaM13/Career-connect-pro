import { useEffect, useState } from "react";
import axios from "axios";
import NavigationButtons from "../components/NavigationButtons";

function Reviews() {

  const [reviews, setReviews] = useState([]);

  const [formData, setFormData] = useState({
    user_id: "",
    company_id: "",
    rating: "",
    review_text: ""
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/review/"
      );

      setReviews(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addReview = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://127.0.0.1:8000/review/create",
        formData
      );

      fetchReviews();

      setFormData({
        user_id: "",
        company_id: "",
        rating: "",
        review_text: ""
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 text-white p-8">
        <h1 className="text-5xl font-bold">
          Reviews & Ratings
        </h1>
      </div>

      <div className="max-w-7xl mx-auto p-8">

        <NavigationButtons />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-6">

          <h2 className="text-3xl font-bold mb-6">
            Add Review
          </h2>

          <form
            onSubmit={addReview}
            className="space-y-4"
          >

            <input
              type="number"
              name="user_id"
              placeholder="User ID"
              value={formData.user_id}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
              required
            />

            <input
              type="number"
              name="company_id"
              placeholder="Company ID"
              value={formData.company_id}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
              required
            />

            <select
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
              required
            >
              <option value="">Select Rating</option>
              <option value="1">⭐ 1</option>
              <option value="2">⭐⭐ 2</option>
              <option value="3">⭐⭐⭐ 3</option>
              <option value="4">⭐⭐⭐⭐ 4</option>
              <option value="5">⭐⭐⭐⭐⭐ 5</option>
            </select>

            <textarea
              name="review_text"
              placeholder="Write your review..."
              value={formData.review_text}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
              rows="4"
              required
            />

            <button
              type="submit"
              className="bg-orange-600 text-white px-6 py-3 rounded-xl"
            >
              Submit Review
            </button>

          </form>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">

          <h2 className="text-3xl font-bold mb-6">
            Reviews List
          </h2>

          <div className="space-y-4">

            {reviews.map((review) => (

              <div
                key={review.id}
                className="border rounded-2xl p-5"
              >
                <p>
                  <strong>Rating:</strong>
                  {" "}
                  {"⭐".repeat(review.rating)}
                </p>

                <p className="mt-2">
                  {review.review_text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Reviews;