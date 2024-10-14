import React from "react";

const Landing = ({ img, title, subTitle, btnText }) => {
  return (
    <div className="w-full text-white text-center overflow-hidden lg:h-[750px] md:h-[550px] h-[310px]">
      <div className="relative  ">
        <div className="object-contain place-content-center   h-[750px]">
          <img src={img} alt="" />
        </div>
      </div>
      <div className="w-full bg-custom-gradient3 px-18 py-20  z-40 text-center relative flex flex-col gap-2  lg:leading-10 md:leading-8 lg:h-[860px] lg:bottom-[860px] md:bottom-[860px] md:h-[550px] bottom-[880px] ">
        <h1 className="font-extrabold md:mb-3 2xl:text-7xl lg:pt-64 md:text-[3.5rem] md:pt-24 text-[1.8rem] mt-48 lg:w-5/12 leading-relaxed lg:leading-[4rem] mx-auto">
          {title}
        </h1>

        <i className="lg:text-2xl md:text-[1.4rem] text-[14px] px-20 lg:my-0 md:-my-3">
          {subTitle}
        </i>
        <button className="rounded-full bg-[#FFD23330] border-[#FFD233] border block mx-auto md:px-8 md:py-4 hover:bg-yellow-400 hover:text-black lg:mt-6 lg:text-xl md:mt-8 px-5 py-2 mt-1">
          {btnText}
        </button>
      </div>
    </div>
  );
};

export default Landing;
