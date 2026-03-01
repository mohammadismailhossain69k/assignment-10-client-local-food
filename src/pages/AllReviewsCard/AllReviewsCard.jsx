import React from "react";
import { IoIosStar, IoIosPin, IoIosRestaurant, IoIosPerson } from "react-icons/io";
import { Link } from "react-router";
import Container from "../../component/Container";

const AllReviewsCard = ({ review }) => {
  const { _id, photo, foodName, restaurantName, restaurantLocation, reviewerName, rating } = review;

  return (
    <Container>
      <div className="group relative">
        {/* Main Card Container */}
        <div className="card bg-slate-900/40 backdrop-blur-md border border-slate-700/50 shadow-xl overflow-hidden rounded-3xl transition-all duration-500 hover:shadow-cyan-500/10 hover:-translate-y-2 h-full w-[340px]">
          {/* Image Section with Gradient Overlay */}
          <figure className="relative h-56 overflow-hidden">
            <img
              src={photo}
              alt={foodName}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>

            {/* Floating Rating Badge */}
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 flex items-center gap-1">
              <IoIosStar className="text-yellow-400" />
              <span className="text-white text-sm font-bold">{rating}</span>
            </div>
          </figure>

          {/* Content Section */}
          <div className="p-6 flex flex-col justify-between h-[280px]">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {foodName}
              </h2>

              <div className="space-y-2 mb-4">
                <p className="flex items-center gap-2 text-slate-300 text-sm">
                  <span className="text-cyan-400 font-bold">Restaurant:</span> {restaurantName}
                </p>

                <p className="flex items-center gap-2 text-slate-400 text-xs italic">
                  <IoIosPin className="text-cyan-500" /> {restaurantLocation}
                </p>

                <div className="flex items-center gap-2 mt-4 bg-white/5 p-2 rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                    <IoIosPerson className="text-cyan-400 text-lg" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                      Reviewer
                    </span>
                    <span className="text-sm text-slate-200 font-medium">{reviewerName}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-4">
              <Link
                to={`/foodDetails/${_id}`}
                className="w-full btn bg-cyan-600 hover:bg-cyan-500 text-white border-none rounded-xl shadow-lg shadow-cyan-900/20 transition-all font-bold group-hover:gap-3"
              >
                View Details
                <span className="transition-all group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default AllReviewsCard;
