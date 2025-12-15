import React from "react";
import { IoIosStarHalf } from "react-icons/io";
import { Link } from "react-router";

const AllReviewsCard = ({ review }) => {
  // console.log (review)
  const { _id, photo, foodName, restaurantName, restaurantLocation, reviewerName, rating } = review;
  return (
    <div className="overflow-x-auto p-4">
      <div className="card bg-purple-100 shadow-sm h-137.5  transform transition duration-300 hover:scale-105 pt-8">
        <figure className="px-8 pt-10">
          <img src={photo} alt="" className="rounded-xl h-115.5 " />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{foodName}</h2>
          <p className=" font-semibold">RestaurantName : {restaurantName}</p>
          <p className=" font-semibold">RestaurantLocation : {restaurantLocation}</p>
          <p className=" font-semibold">ReviewerNam : {reviewerName}</p>
          <p className="flex items-center font-semibold gap-3">
            <span className="text-red-400 text-2xl">
              <IoIosStarHalf />
            </span>
            {rating}
          </p>
          <div>
            {/* to={`/foodDetails/${_id}`}  */}
            <Link to={`/foodDetails/${_id}`} className="btn bg-primary text-white w-full">
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllReviewsCard;
