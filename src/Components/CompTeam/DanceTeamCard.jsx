import React from "react";

const DanceTeamCard = ({ img, title, subtitle }) => {
  return (
    <div className=" text-center flex flex-col items-center gap-8  md:w-1/2 w-[20rem] ">
      <div>
        <img src={img} alt="" />
      </div>
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        <h2 className="mt-1 mb-7 text-xl font-bold">{subtitle}</h2>
        <button className="rounded-full mx-auto cursor-pointer text-[#FFD233]  border border-[#FFD233] block  px-6 py-2  md:text-lg text-[14px]">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default DanceTeamCard;
