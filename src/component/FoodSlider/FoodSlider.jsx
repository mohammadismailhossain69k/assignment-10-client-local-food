
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

//img
import foodImg1 from '../../assets/bargar.avif'
import foodImg2 from '../../assets/food.avif'
import foodImg3 from '../../assets/food-3.avif'
import foodImg4 from '../../assets/food-4.avif'
import foodImg5 from '../../assets/food-5.avif'
import foodImg6 from '../../assets/food-6.avif'

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function FoodSlider() {
  return (
    <>
      <Swiper
        spaceBetween={20}
        centeredSlides={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide><img src={foodImg1} className='w-full h-122.5 p-2  object-cover  max-w-6xl mx-auto' alt="" /></SwiperSlide>
        <SwiperSlide><img src={foodImg2} className='w-full h-122.5 p-2 object-cover max-w-6xl mx-auto' alt="" /></SwiperSlide>
        <SwiperSlide><img src={foodImg3} className='w-full h-122.5 p-2 object-cover max-w-6xl mx-auto' alt="" /></SwiperSlide>
        <SwiperSlide><img src={foodImg4} className='w-full h-122.5 p-2 object-cover max-w-6xl mx-auto' alt="" /></SwiperSlide>
        <SwiperSlide><img src={foodImg5} className='w-full h-122.5 p-2 object-cover max-w-6xl mx-auto' alt="" /></SwiperSlide>
        <SwiperSlide><img src={foodImg6} className='w-full h-122.5 p-2 object-cover max-w-6xl mx-auto' alt="" /></SwiperSlide>
       
      </Swiper>
    </>
  );
}
