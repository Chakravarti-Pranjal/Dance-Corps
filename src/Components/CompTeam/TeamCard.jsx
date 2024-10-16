import React from "react";
import { NavLink } from "react-router-dom";

const TeamCard = ({ img, title, subTitle }) => {
  return (
    <div className="flex-shrink-0  w-[20rem] sm:w-[23.5rem] lg:w-[19rem] 2xl:w-[22rem] mx-auto relative group transform transition-all duration-700 ease-in-out hover:scale-105">
      {/* Image container */}
      <div className="w-full h-full">
        {" "}
        {/* Adjust the height here if needed */}
        <img
          src={img}
          alt="img"
          className="object-cover rounded-br-[2.4rem] rounded-bl-[2.4rem] xl:w-[25rem]" // Ensure image fills the container
        />
      </div>

      {/* Text container */}
      <div className="absolute bottom-0 w-full h-[200px] bg-custom-gradient2 rounded-br-[2.4rem] rounded-bl-[2.4rem] transition-all duration-700 ease-in-out delay-100 px-8 text-center">
        <div className="absolute bottom-7 left-10 text-white opacity-100">
          <p className="2xl:text-2xl text-xl text-[#FFD233] font-bold">{title}</p>
          <p className="2xl:text-2xl text-xl text-[#FFD233] font-bold">{subTitle}</p>
          <NavLink to="">
            <button className="rounded-full mx-auto cursor-pointer text-[#FFD233]  bg-[#FFD23354] border border-[#FFD233] block  px-6 py-2 lg:mt-8 lg:text-lg md:mt-8 mt-6">
              Learn More
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
