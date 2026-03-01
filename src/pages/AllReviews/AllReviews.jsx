import React, { useState } from "react";
import { useLoaderData } from "react-router";
import AllReviewsCard from "../AllReviewsCard/AllReviewsCard";
import { FiSearch } from "react-icons/fi";

const AllReviews = () => {
  const allReviewsData = useLoaderData();
  const [searchTerm, setSearchTerm] = useState("");

  // Search Logic (Optional: jodi kaj korate chao)
  const filteredReviews = allReviewsData.filter((review) =>
    review.foodName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="bg-gray-900 min-h-screen py-12">
      {/* Title Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Explore All <span className="text-cyan-500">Culinary Foods</span>
        </h1>
        <p className="text-gray-400 mt-3 text-lg">
          Discover the best tastes shared by our community
        </p>
        <div className="h-1.5 w-32 bg-cyan-600 mx-auto mt-4 rounded-full shadow-lg shadow-cyan-500/50"></div>
      </div>

      {/* Static Search Field */}
      <div className="w-11/12 md:w-2/3 lg:w-1/2 mx-auto mb-12">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <FiSearch className="text-cyan-500 text-xl group-focus-within:scale-110 transition-transform" />
          </div>
          <input
            type="text"
            placeholder="Search for a food or restaurant..."
            className="w-full bg-slate-800/50 border border-slate-700 text-white pl-12 pr-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all backdrop-blur-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Grid Layout - items-stretch ensure kore sob card soman lomba hobe */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-11/12 mx-auto items-stretch">
        {filteredReviews.length > 0 ? (
          filteredReviews.map((review) => <AllReviewsCard key={review._id} review={review} />)
        ) : (
          <div className="col-span-full text-center py-20">
            <p className="text-gray-500 text-xl italic">No reviews found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllReviews;
