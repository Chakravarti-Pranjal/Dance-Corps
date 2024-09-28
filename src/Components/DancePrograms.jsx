import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// Optionally import other Swiper features if needed
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import SlideCard from "../SlideCard";
import pg1 from "../../public/assets/pg1.png";
import pg2 from "../../public/assets/pg2.png";
import pg3 from "../../public/assets/pg3.png";
import pg4 from "../../public/assets/pg4.png";

const DancePrograms = () => {
  return (
    <div className=" py-28">
      <div className="mx-auto flex flex-col items-center justify-center leading-10 mb-12">
        <p className="rounded-full  bg-[#FFD233]   px-5 py-1  text-black ">
          Most Trending
        </p>
        <h1 className="lg:text-6xl font-bold my-5">Our Dance Programs</h1>
        <i className="text-xl">Find the Perfect Dance Class for You!</i>
      </div>

      <Swiper
        modules={[Autoplay]} // Optional: Add modules for additional features
        spaceBetween={0} // Space between slides
        autoplay={{ delay: 3000, disableOnInteraction: false }} // Auto play slides every 3 seconds
        loop={true} // Infinite loop mode
        breakpoints={{
          // when window width is >= 640px
          640: {
            slidesPerView: 1, // Show 1 slide for mobile devices
          },
          // when window width is >= 768px
          768: {
            slidesPerView: 2, // Show 2 slides for tablets
          },
          // when window width is >= 1024px
          1024: {
            slidesPerView: 3, // Show 3 slides for desktops
          },
          1880: {
            slidesPerView: 4,
          },
        }}
        className="mx-3"
      >
        <SwiperSlide>
          <SlideCard
            img={pg1}
            tag="New"
            title="Ballet for All Ages"
            subtitle="Learn the grace and precision of ballet in our structured classes designed for beginners to advanced dancers."
          />
        </SwiperSlide>

        <SwiperSlide>
          <SlideCard
            img={pg2}
            title="Jazz Dance"
            subtitle="Move to the beat with our high-energy jazz classes. Perfect for anyone looking to learn a dynamic and exciting dance routine."
          />
        </SwiperSlide>

        <SwiperSlide>
          <SlideCard
            img={pg3}
            title="Hip-Hop Dance"
            subtitle="Move to the beat with our high-energy hip-hop classes. Perfect for anyone looking to learn a dynamic and exciting dance routine."
          />
        </SwiperSlide>

        <SwiperSlide>
          <SlideCard
            img={pg4}
            title="Latin Dance Styles"
            subtitle="Learn the grace and precision of ballet in our structured classes designed for beginners to advanced dancers."
          />
        </SwiperSlide>

        <SwiperSlide>
          <SlideCard
            img={pg3}
            title="Hip-Hop Dance"
            subtitle="Move to the beat with our high-energy hip-hop classes. Perfect for anyone looking to learn a dynamic and exciting dance routine."
          />
        </SwiperSlide>
      </Swiper>

      <button className="rounded-full italic  border-[#FFD233] border block mx-auto px-4 py-2 text-yellow-400 hover:bg-yellow-400 hover:text-black  lg:mt-12 lg:text-xl md:mt-8">
        See More
      </button>
    </div>
  );
};

export default DancePrograms;
