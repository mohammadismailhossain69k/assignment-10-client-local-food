import React from 'react';
import { toast } from 'react-toastify';

const AddReview= () => {
const handleSubmit = (e) => {
  e.preventDefault();

  const form = e.target;

  const newUser = {
    foodName: form.foodName.value,
    restaurantName: form.restaurantName.value,
    category: form.category.value,
    rating: parseFloat(form.rating.value),
    image: form.image.value,
    description: form.description.value,
  };

 
//very important amra akane mongodb te from ar data gola send koresi
  fetch("https://assignment-10-server-project.vercel.app/users", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(newUser),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log("Saved to DB:", data);
      form.reset();
    });

  //finished send kora
};
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white/20 backdrop-blur-lg rounded-2xl p-6 shadow-xl">
        
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Add a New Review
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="foodName"
            placeholder="Food Name"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 text-white placeholder-white focus:outline-none"
          />

          <input
            type="text"
            name="restaurantName"
            placeholder="Restaurant Name"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 text-white placeholder-white focus:outline-none"
          />

          <input
            type="text"
            name="category"
            placeholder="Food Category (Pizza, Burger...)"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 text-white placeholder-white focus:outline-none"
          />

          <input
            type="number"
            name="rating"
            min="1"
            max="5"
            step="0.1"
            placeholder="Rating (1-5)"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 text-white placeholder-white focus:outline-none"
          />

          <input
            type="text"
            name="image"
            placeholder="Food Image URL"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 text-white placeholder-white focus:outline-none"
          />

          <textarea
            name="description"
            rows="4"
            placeholder="Food Description"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/30 text-white placeholder-white focus:outline-none"
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-blue-600 hover:bg-blue-700 rounded-xl text-white text-lg font-semibold transition"
          >
            Add Food
          </button>

        </form>
      </div>
    </div>
  );
};
export default AddReview;