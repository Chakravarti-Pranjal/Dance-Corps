import React from "react";

const Landing = ({ img, title, subTitle, btnText }) => {
  return (
    <div className="relative w-full h-[300px] md:h-[450px] lg:h-[500px] 2xl:h-[650px]  text-white text-center overflow-hidden">
      {/* Image Section */}
      <img
        src={img}
        alt=""
        className="w-full lg:h-auto lg:object-contain h-full object-cover"
      />

      {/* Overlaying Text Section */}
      <div className="absolute inset-0 bg-custom-gradient3 bg-opacity-80 flex flex-col items-center justify-center gap-4 px-4 md:px-10 py-10 md:py-20">
        <h1 className="font-extrabold text-[1.5rem] md:text-[3.5rem] 2xl:text-7xl leading-7 md:leading-[4rem] 2xl:w-6/12 lg:w-7/12 w-11/12 md:pt-36 2xl:pt-72 lg:pt-40 pt-32">
          {title}
        </h1>

        <i className="text-[10px] md:text-[1.4rem] lg:text-2xl px-8 md:px-20">
          {subTitle}
        </i>

        <button className="rounded-full bg-[#FFD23330] border-[#FFD233] border mx-auto md:px-8 md:py-4 px-5 py-2 hover:bg-yellow-400 hover:text-black lg:text-xl text-[10px]">
          {btnText}
        </button>
      </div>
    </div>
  );
};

export default Landing;
