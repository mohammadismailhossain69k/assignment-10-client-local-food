import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";
import { toast } from "react-toastify";
import { FaMapMarkerAlt, FaStar, FaUtensils, FaUser } from "react-icons/fa";

const FoodDetails = () => {
  const product = useLoaderData();
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const handleAddComment = () => {
    if (comment.trim() === "") return;
    setComments([{ text: comment, date: new Date().toLocaleDateString() }, ...comments]);
    setComment("");
    toast.success("Comment added successfully!");
  };

  const { _id, foodName, photo, rating, restaurantLocation, restaurantName, reviewerName } =
    product;

  return (
    <div className="bg-gray-900 min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Main Details Card */}
        <div className="bg-gray-800 rounded-3xl overflow-hidden shadow-2xl border border-gray-700 mb-10">
          <div className="flex flex-col lg:flex-row">
            {/* Image Section */}
            <div className="lg:w-1/2 h-[400px] lg:h-auto overflow-hidden">
              <img
                src={photo}
                alt={foodName}
                className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
              />
            </div>

            {/* Content Section */}
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4 w-fit">
                Featured Food
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">{foodName}</h1>

              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-300">
                  <FaUtensils className="mr-3 text-primary" />
                  <span className="font-medium">Restaurant:</span>
                  <span className="ml-2">{restaurantName}</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <FaUser className="mr-3 text-primary" />
                  <span className="font-medium">Reviewer:</span>
                  <span className="ml-2 italic">{reviewerName}</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <FaMapMarkerAlt className="mr-3 text-primary" />
                  <span className="font-medium">Location:</span>
                  <span className="ml-2">{restaurantLocation}</span>
                </div>
                <div className="flex items-center">
                  <FaStar className="mr-3 text-yellow-400" />
                  <span className="font-bold text-xl text-white">{rating}</span>
                  <span className="text-gray-400 ml-1">/ 5.0</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Link
                  to="/"
                  className="btn btn-primary px-8 rounded-xl shadow-lg shadow-primary/20"
                >
                  Back to Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Comment Section */}
        <div className="bg-gray-800/50 backdrop-blur-md rounded-3xl p-8 border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            Community Comments{" "}
            <span className="ml-3 text-sm bg-gray-700 px-2 py-1 rounded text-gray-400">
              {comments.length}
            </span>
          </h2>

          <div className="relative mb-8">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What's on your mind about this dish?"
              className="w-full bg-gray-900 text-white p-5 rounded-2xl border border-gray-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition duration-200 min-h-[120px]"
            />
            <button
              onClick={handleAddComment}
              className="mt-4 bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg"
            >
              Post Comment
            </button>
          </div>

          {/* Comment List */}
          <div className="space-y-6">
            {comments.length > 0 ? (
              comments.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-5 bg-gray-800 rounded-2xl border border-gray-700 animate-fade-in"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold shadow-inner">
                    {reviewerName?.charAt(0) || "U"}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-white font-semibold">User</h4>
                      <span className="text-xs text-gray-500">{item.date}</span>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500 italic">
                No comments yet. Be the first to review!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
