import React, { useEffect, useState } from "react";
import { FaStarHalfAlt } from "react-icons/fa";
import { toast } from "react-toastify";

const AllReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);

  // GET data
  useEffect(() => {
    fetch("https://assignment-10-server-project.vercel.app/users")
      .then(res => res.json())
      .then(data => setReviews(data));
  }, []);

  // DELETE
  const handleDelete = (id) => {
    fetch(`https://assignment-10-server-project.vercel.app/users/${id}`, {
      method: "DELETE",
    })
      .then(res => res.json())
      .then(() => {
        const remaining = reviews.filter(r => r._id !== id);
        toast.success('Delate Successful')
        setReviews(remaining);
      });
  };

  // UPDATE submit
  const handleUpdate = (e) => {
    e.preventDefault();

    const form = e.target;
    const updatedReview = {
      foodName: form.foodName.value,
      restaurantName: form.restaurantName.value,
      rating: form.rating.value,
      description: form.description.value,
    };

    fetch(`https://assignment-10-server-project.vercel.app/users/${selectedReview._id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedReview),
    })
      .then(res => res.json())
      .then(() => {
        toast.success("Update Successful")
        const updatedData = reviews.map(r =>
          r._id === selectedReview._id
            ? { ...r, ...updatedReview }
            : r
        );
        setReviews(updatedData);
        setSelectedReview(null);
      });
  };

  return (
    <div className="min-h-screen p-6  text-white">
      <h1 className="text-3xl font-bold text-center mb-6">
        All Reviews
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map(review => (
          <div key={review._id} className="bg-white/20 p-4 rounded-xl">
            <img
              src={review.image}
              className="h-40 w-full object-cover rounded-lg"
            />

            <h2 className="text-xl font-semibold mt-2">
              {review.foodName}
            </h2>

            <p>{review.restaurantName}</p>
            <p className="flex  items-center gap-2"><FaStarHalfAlt/> {review.rating}</p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => handleDelete(review._id)}
                className="flex-1 bg-red-600 py-2 rounded-lg"
              >
                Delete
              </button>

              <button
                onClick={() => setSelectedReview(review)}
                className="flex-1 bg-yellow-500 py-2 rounded-lg"
              >
                Update
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* UPDATE FORM */}
      {selectedReview && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
          <form
            onSubmit={handleUpdate}
            className="bg-gray-800 p-6 rounded-xl w-96"
          >
            <h2 className="text-xl font-bold mb-4">Update Review</h2>

            <input
              defaultValue={selectedReview.foodName}
              name="foodName"
              className="w-full mb-2 p-2 rounded text-black"
            />

            <input
              defaultValue={selectedReview.restaurantName}
              name="restaurantName"
              className="w-full mb-2 p-2 rounded text-black"
            />

            <input
              defaultValue={selectedReview.rating}
              name="rating"
              className="w-full mb-2 p-2 rounded text-black"
            />

            <textarea
              defaultValue={selectedReview.description}
              name="description"
              className="w-full mb-3 p-2 rounded text-black"
            />

            <div className="flex gap-3">
              <button className="flex-1 bg-blue-600 py-2 rounded">
                Save
              </button>

              <button
                type="button"
                onClick={() => setSelectedReview(null)}
                className="flex-1 bg-gray-500 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AllReviews;
