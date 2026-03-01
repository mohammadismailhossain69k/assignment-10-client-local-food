import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade"; // Fade effect er jonno

// Images (Tumar assets theke)
import foodImg1 from "../../assets/bargar.avif";
import foodImg2 from "../../assets/food.avif";
import foodImg3 from "../../assets/food-3.avif";
import foodImg4 from "../../assets/food-4.avif";
import foodImg5 from "../../assets/food-5.avif";
import foodImg6 from "../../assets/food-6.avif";

// Import required modules
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { Link } from "react-router";

const slides = [
  {
    img: foodImg1,
    title: "Savor the Best Flavors",
    desc: "Discover authentic local cuisines reviewed by thousands.",
  },
  {
    img: foodImg2,
    title: "Healthy & Fresh",
    desc: "We bring you the freshest organic ingredients from local farms.",
  },
  {
    img: foodImg3,
    title: "Street Food Magic",
    desc: "Explore the hidden gems of street food in your city.",
  },
  {
    img: foodImg4,
    title: "Fine Dining Experience",
    desc: "Find the most luxurious dining spots for your special moments.",
  },
  {
    img: foodImg5,
    title: "Fast & Delicious",
    desc: "Quick bites that don't compromise on taste or quality.",
  },
  {
    img: foodImg6,
    title: "Sweet Delights",
    desc: "Satisfy your cravings with the best desserts in town.",
  },
];

export default function FoodSlider() {
  return (
    <div className="relative group">
      <Swiper
        spaceBetween={0}
        effect={"fade"} // Slide poriborte Fade effect dilae premium lage
        centeredSlides={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true, // Choto-boro bullet style
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        className="mySwiper rounded-3xl overflow-hidden shadow-2xl border border-white/10"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-[400px] md:h-[450px] w-full">
              {/* Main Image */}
              <img src={slide.img} className="w-full h-full object-cover" alt={slide.title} />

              {/* Black Overlay with Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex items-center">
                <div className="ml-10 md:ml-20 max-w-lg text-left p-4">
                  <h2 className="text-3xl md:text-5xl font-black text-white mb-4 animate__animated animate__fadeInDown">
                    {slide.title}
                  </h2>
                  <p className="text-gray-200 text-sm md:text-lg mb-8 animate__animated animate__fadeInUp">
                    {slide.desc}
                  </p>
                  <div className="flex gap-4">
                    <Link
                      to="/allreviews"
                      className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg"
                    >
                      Order Now
                    </Link>
                    <button className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-xl transition-all">
                      View Menu
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Swiper Styles (Global CSS e thaka bhalo) */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: white !important;
          background: rgba(255, 255, 255, 0.1);
          width: 50px !important;
          height: 50px !important;
          border-radius: 50%;
          backdrop-filter: blur(10px);
          opacity: 0;
          transition: all 0.3s;
        }
        .group:hover .swiper-button-next,
        .group:hover .swiper-button-prev {
          opacity: 1;
        }
        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 20px !important;
          font-weight: bold;
        }
        .swiper-pagination-bullet-active {
          background: #0891b2 !important; /* Cyan-600 */
          width: 25px !important;
          border-radius: 5px !important;
        }
      `}</style>
    </div>
  );
}
