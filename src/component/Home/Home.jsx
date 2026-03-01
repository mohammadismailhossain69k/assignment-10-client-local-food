import React from "react";
import FoodSlider from "../FoodSlider/FoodSlider";
import { Link, useLoaderData } from "react-router";
import FoodCard from "../../pages/FoodCard/FoodCard";
import pizzaImg from "../../assets/pizza.avif";
import burgarImg from "../../assets/burgar.avif";
import sushiImg from "../../assets/Sushi.avif";
import Container from "../Container";

const Home = () => {
  const foodData = useLoaderData();

  return (
    <Container>
      <div className="bg-gray-900 min-h-screen pb-16">
        {/* Hero Slider Section */}
        <div className="pt-6 w-11/12 mx-auto">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-700">
            <FoodSlider />
          </div>
        </div>

        {/* Popular Foods Section */}
        <div className="w-11/12 mx-auto mt-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl text-white font-extrabold tracking-tight">
              Popular <span className="text-primary">Local Foods</span>
            </h1>
            <div className="h-1 w-24 bg-primary mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {foodData?.map((food) => (
              <div key={food._id} className="transform transition duration-300 hover:scale-[1.02]">
                <FoodCard food={food} />
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Link
              to="allreviews"
              className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-200 bg-primary font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-opacity-90 shadow-lg"
            >
              Show All Delicacies
            </Link>
          </div>

          {/* Call to Action Section */}
          <section className="mt-24 relative overflow-hidden bg-gradient-to-r from-purple-600 to-indigo-700 py-16 px-8 rounded-3xl text-center shadow-2xl">
            <div className="relative z-10">
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
                Are You A Food Lover?
              </h1>
              <p className="text-purple-100 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                Explore thousands of flavors from the best local chefs across the country.
              </p>
              <button className="bg-white text-purple-700 font-bold px-10 py-4 rounded-full shadow-xl hover:bg-gray-100 transition-all transform hover:scale-105">
                Explore Now
              </button>
            </div>
            {/* Decorative Circles */}
            <div className="absolute top-[-20%] left-[-10%] w-64 h-64 bg-white opacity-10 rounded-full"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-64 h-64 bg-white opacity-10 rounded-full"></div>
          </section>

          {/* Featured Section */}
          <section className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Selections</h2>
              <p className="text-gray-400 mt-2">Handpicked favorites just for you</p>
            </div>

            <div className="flex justify-center gap-8 flex-wrap">
              {[
                { img: pizzaImg, title: "Classic Pizza", loc: "Italiano, Dhaka" },
                { img: burgarImg, title: "Juicy Burger", loc: "Burger House, Ctg" },
                { img: sushiImg, title: "Premium Sushi", loc: "Sushi World, Sylhet" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="w-72 bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-2 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                      src={item.img}
                      alt={item.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center mt-2 text-gray-400">
                      <span className="text-sm">📍 {item.loc}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Static section */}
          <section className="py-16 bg-slate-900/50 backdrop-blur-md mt-20 rounded-3xl border border-slate-800">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { label: "Active Users", value: "10K+" },
                { label: "Food Reviews", value: "25K+" },
                { label: "Expert Chefs", value: "500+" },
                { label: "Cities", value: "15+" },
              ].map((stat, idx) => (
                <div key={idx} className="space-y-2">
                  <h3 className="text-4xl font-extrabold text-cyan-500">{stat.value}</h3>
                  <p className="text-slate-400 text-sm uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* HOw its work sections */}
          <section className="py-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
              <p className="text-slate-400">Your journey to delicious food in 3 simple steps</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  step: "01",
                  title: "Find Food",
                  desc: "Search for your favorite local delicacies or restaurants.",
                  icon: "🔍",
                },
                {
                  step: "02",
                  title: "Read Reviews",
                  desc: "Check honest ratings and photos from our community.",
                  icon: "⭐",
                },
                {
                  step: "03",
                  title: "Enjoy & Share",
                  desc: "Visit the place and share your own experience with us.",
                  icon: "🍲",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="relative p-8 bg-slate-800/30 rounded-3xl border border-slate-700/50 hover:border-cyan-500/50 transition-all group"
                >
                  <div className="text-5xl mb-6">{item.icon}</div>
                  <div className="absolute top-6 right-8 text-6xl font-black text-white/5 group-hover:text-cyan-500/10 transition-colors">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Why choose foo lover sections */}
          <section className="py-20 bg-gradient-to-b from-transparent to-cyan-950/20 rounded-3xl px-8">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2 space-y-6">
                <h2 className="text-4xl font-bold text-white leading-tight">
                  Why <span className="text-cyan-500">FoodLover</span> is the best choice for you?
                </h2>
                <p className="text-slate-400">
                  We provide a platform where foodies can connect with authentic local tastes. No
                  fake reviews, only real experiences from real people.
                </p>
                <ul className="space-y-4">
                  {[
                    "Verified Local Reviews",
                    "High Quality Food Photos",
                    "Direct Restaurant Location",
                  ].map((list, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-200">
                      <span className="w-6 h-6 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center text-xs">
                        ✔
                      </span>
                      {list}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-48 bg-slate-800 rounded-2xl overflow-hidden border border-slate-700">
                    <img
                      src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=300"
                      className="w-full h-full object-cover opacity-60 hover:opacity-100 transition"
                      alt="food"
                    />
                  </div>
                  <div className="h-64 bg-slate-800 rounded-2xl overflow-hidden border border-slate-700">
                    <img
                      src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=300"
                      className="w-full h-full object-cover opacity-60 hover:opacity-100 transition"
                      alt="food"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="h-64 bg-slate-800 rounded-2xl overflow-hidden border border-slate-700">
                    <img
                      src="https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=300"
                      className="w-full h-full object-cover opacity-60 hover:opacity-100 transition"
                      alt="food"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Container>
  );
};

export default Home;
