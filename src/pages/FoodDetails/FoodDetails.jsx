import React, { useState } from 'react';
import {  Link, useLoaderData } from 'react-router';
import { toast } from 'react-toastify';

const FoodDetails = () => {
  const product = useLoaderData();
  console.log (product)

  //Comment work 
   const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const handleAddComment = () => {
    if (comment.trim() === "") return;

    setComments([...comments, comment]);
    setComment("");
    return toast.success('Add Comment')
  };

//product Disturcturing 
  const {_id, foodName,photo,rating,restaurantLocation,restaurantName,reviewerName  } = product;
    return (
    <div className="w-11/12  hero  mx-auto min-h-[90vh]  flex flex-col gap-5">
  <div className="hero-content flex-col bg-[#050E3C] shadow-md lg:flex-row text-white p-8 w-full">
    <img
      src={photo} className='w-87 h-87 rounded-lg'
    />
    <div className=''>
      <h1 className="text-3xl font-semibold">{foodName}</h1>
      <p className=" my-3 text-gray-500">RestaurantName: {restaurantName}</p>
      <p className=" my-3 text-gray-500">reviewerName: {reviewerName}</p>
      <div>
        <p className=" my-3 text-gray-500">Location: {restaurantLocation}</p>
        <p className=" my-3 text-gray-500">Rating: {rating}</p>
      </div>
      {/* button */}
      <Link className="btn btn-primary" to="/">See All Food</Link>
    </div>
  </div>
  {/* Comment work  */}
 <div className="w-full p-6 rounded-xl">
  {/* Title */}
  <h2 className="text-2xl text-white font-semibold mb-4">Comments</h2>

  {/* Textarea */}
  <textarea
    value={comment}
    onChange={(e) => setComment(e.target.value)}
    placeholder="Write a comment..."
    className="w-full p-4 rounded-lg border-2 text-white border-blue-400 focus:outline-none"
  />

  {/* Button */}
  <button
    onClick={handleAddComment}
    className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
  >
    Add Comment
  </button>

  {/* Comment List */}
  <div className="mt-6 space-y-3">
    {comments.map((item, index) => (
      <div
        key={index}
        className="bg-white/20 backdrop-blur-md p-4 rounded-lg text-white"
      >
        {item}
      </div>
    ))}
  </div>
</div>


  {/*  */}
  </div>
    );
};

export default FoodDetails;
