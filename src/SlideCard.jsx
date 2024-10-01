import React from "react";

const SlideCard = ({ img, title, subtitle, tag }) => {
  return (
    <div className="w-[22.8rem] sm:w-[23.5rem] lg:w-[18rem] 2xl:w-[28.5rem] xl:w-[24.6rem] mx-auto relative group">
      {/* Responsive Image */}
      <img
        src={img}
        alt=""
        className="w-full h-auto object-cover rounded-[2.4rem]" // Ensures the image fills the width and maintains aspect ratio
      />

      <div className="w-full bg-custom-gradient p-20 absolute top-0 right-1 h-full rounded-[2.4rem] opacity-0 group-hover:opacity-[0.9] transition-all duration-700 ease-in-out delay-100 px-20 text-white">
        <div className="w-14 text-center absolute top-4 right-8">
          <p className="rounded-full bg-green-500 px-2 relative 2xl:left-0 xl:left-5">
            {tag}
          </p>
        </div>
        <div className="absolute bottom-11 left-10">
          <p className="text-2xl">{title}</p>
          <p className="mt-2 text-white 2xl:text-base text-sm font-extralight 2xl:w-full md:w-80 w-72">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SlideCard;
