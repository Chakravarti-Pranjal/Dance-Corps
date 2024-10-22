import React from "react";

const SlideCard = ({ img, title, subtitle, tag }) => {
  return (
    <div className="w-[22.8rem]  3xl:w-[28rem] xl1:w-[22.4rem] xl:w-[19rem]  lg:w-[18.8rem] md:w-[22.9rem] mx-auto relative group">
      {/* Responsive Image */}
      <img
        src={img}
        alt=""
        className="w-full h-auto object-cover rounded-[2.4rem]" // Ensures the image fills the width and maintains aspect ratio
      />

      <div className="w-full bg-custom-gradient p-20 absolute top-0  h-full rounded-[2.4rem] opacity-1 transition-all duration-700 ease-in-out delay-100 px-20 text-white">
        <div className="w-14 text-center absolute top-4 right-8">
          <p className="rounded-full bg-green-500 px-2 relative 2xl:left-0 xl:left-5">
            {tag}
          </p>
        </div>
        <div className="absolute bottom-4 left-7">
          <p className="text-xl font-semibold text-[#FFD233]">{title}</p>
          <p className="mt-2 text-white 3xl:text-base text-[11px] font-extralight 2xl:w-[95%] md:w-11/12 w-72">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SlideCard;
