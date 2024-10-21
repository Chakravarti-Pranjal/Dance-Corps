import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// Optionally import other Swiper features if needed
import { Pagination, Autoplay } from "swiper/modules";

import SlideCard from "../SlideCard";

const pg1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/pg1.png";
const pg2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/pg2.png";
const pg3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/pg3.png";
const pg4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/pg4.png";
const pg5 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/pg5.png";
const pg6 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/pg6.png";

const DancePrograms = () => {
  return (
    <div className=" lg:py-6 py-12">
      <div className="mx-auto flex flex-col items-center justify-center 2xl:leading-10 2xl:mb-12 lg:leading-8 lg:mb-10">
        <p className="rounded-full  bg-[#FFD233]   px-5 py-1  text-black ">
          Most Trending
        </p>
        <h1 className="2xl:text-6xl lg:text-5xl font-bold 2xl:my-4 lg:my-3 md:text-5xl text-3xl my-2">
          Our Dance Programs
        </h1>
        <i className="md:text-xl text-sm">
          Find the Perfect Dance Class for You!
        </i>
      </div>

      <div className=" xl:w-full mx-auto mt-8 lg:mt-0">
        <Swiper
          modules={[Autoplay, Pagination]} // Optional: Add modules for additional features
          spaceBetween={0} // Space between slides
          autoplay={{ delay: 3000, disableOnInteraction: false }} // Auto play slides every 3 seconds
          loop={true} // Infinite loop mode
          breakpoints={{
            // when window width is >= 640px
            640: {
              slidesPerView: 1, // Show 1 slide for mobile devices
              pagination: { clickable: true },
            },
            // when window width is >= 768px
            768: {
              slidesPerView: 2, // Show 2 slides for tablets
            },
            // when window width is >= 1024px
            1024: {
              slidesPerView: 3, // Show 3 slides for desktops
            },
            1200: {
              slidesPerView: 4,
            }
            
          }}
          className="mx-3"
        >
          <SwiperSlide>
            <SlideCard
              img={pg1}
              tag="New"
              title="Pre-Dance/Kinder Dance"
              subtitle="Designed for children ages 2–4, this introductory class helps develop rhythm, balance, and coordination. Basic jazz and ballet fundamentals are taught in a fun and engaging way."
            />
          </SwiperSlide>

          <SwiperSlide>
            <SlideCard
              img={pg2}
              title="Lyrical [Ages 13+]"
              subtitle="A blend of ballet's elegance and jazz's strength, this class develops control, balance, and emotional expression through musical interpretation."
            />
          </SwiperSlide>

          <SwiperSlide>
            <SlideCard
              img={pg3}
              title="Jazz"
              subtitle="An energetic class focused on improving technique, stamina, and flexibility. Students explore a variety of jazz styles, from contemporary to funk."
            />
          </SwiperSlide>

          <SwiperSlide>
            <SlideCard
              img={pg4}
              title="Hip Hop (Ages 5+)"
              subtitle="A high-energy class that boosts physical fitness, rhythm, and self-confidence. Dance to the latest music and master the moves you see in today’s music videos!"
            />
          </SwiperSlide>

          <SwiperSlide>
            <SlideCard
              img={pg5}
              title="Ballet"
              subtitle="Taught using the Royal Academy of Dance method, our ballet classes enhance poise, grace, and balance. Ballet provides the essential technical foundation for all dance styles. Anyone interested in pursuing dance at a competitive level MUST take
ballet classes."
            />
          </SwiperSlide>

          <SwiperSlide>
            <SlideCard
              img={pg6}
              title="Acrobatics (ages 5+)"
              subtitle="A fusion of dance and gymnastics, this class focuses on developing acrobatic and gymnastic skills with a strong emphasis on strength and flexibility."
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default DancePrograms;
