import React from "react";
import FoodSlider from "../FoodSlider/FoodSlider";
import { Link, useLoaderData } from "react-router";
import FoodCard from "../../pages/FoodCard/FoodCard";
import pizzaImg from "../../assets/pizza.avif";
import burgarImg from "../../assets/burgar.avif";
import sushiImg from "../../assets/Sushi.avif";
const Home = () => {
  const foodData = useLoaderData();
  console.log(foodData);
  return (
    <div>
      <div className="my-4 w-11/12 mx-auto">
        <FoodSlider />
      </div>

      <div className="w-11/12 mx-auto">
        <h1 className="text-3xl text-white text-center font-semibold">Popular Local Foods</h1>
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-3 mt-10 w-11/12 mx-auto md:gap-5">
          {/* map food  */}
          {foodData.map((food) => (
            <FoodCard key={food._id} food={food}></FoodCard>
          ))}
        </div>

        <div className="flex justify-center mx-auto mt-5 ">
          <Link
            to="allreviews"
            className="btn text-center bg-primary p-7 text-white w-70  h-10 border-0 rounded-md"
          >
            Show All
          </Link>
        </div>

        {/* create 2 static section */}

        <section className="bg-purple-100 py-15 text-center rounded-md my-5">
          <h1 className="text-6xl font-bold mb-6">Food Lover</h1>
          <p className="text-2xl mb-8">Discover delicious foods from everywhere!</p>
          <div className="inline-block bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-700 transition cursor-pointer">
            Explore Now
          </div>
        </section>

        <section className="py-15 bg-purple-100 text-center rounded-md">
          <h2 className="text-4xl font-bold mb-12">Featured Foods</h2>
          <div className="flex justify-center gap-8 flex-wrap">
            <div className="w-64 border rounded-lg shadow-lg p-6 hover:shadow-2xl transition cursor-pointer">
              <div className="h-40 mb-4 flex items-center justify-center">
                <img className="w-52 h-40 rounded-md" src={pizzaImg} alt="" />
              </div>
              <h3 className="text-xl font-semibold">Pizza</h3>
              <p className="text-gray-600">Italiano, Dhaka</p>
            </div>

            <div className="w-64 border rounded-lg shadow-lg p-6 hover:shadow-2xl transition cursor-pointer">
              <div className="h-40 mb-4 flex items-center justify-center">
                <img src={burgarImg} className="w-52 h-40 rounded-md" alt="" />
              </div>
              <h3 className="text-xl font-semibold">Burger</h3>
              <p className="text-gray-600">Burger House, Chittagong</p>
            </div>

            <div className="w-64 border rounded-lg shadow-lg p-6 hover:shadow-2xl transition cursor-pointer">
              <div className="h-40  mb-4 flex items-center justify-center">
                <img src={sushiImg} className="w-52 h-40 rounded-md" alt="" />
              </div>
              <h3 className="text-xl font-semibold">Sushi</h3>
              <p className="text-gray-600">Sushi World, Sylhet</p>
            </div>
          </div>
        </section>

        {/*  */}
      </div>
    </div>
  );
};

export default Home;
