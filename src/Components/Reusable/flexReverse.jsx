import React from "react";

const flexReverse = ({ title, para1, para2, img }) => {
  return (
    <div
      className="w-full text-center  pt-12  overflow-x-hidden bg-[#F9F9F9] "
      name="recreational"
      id="recreational"
    >
      <div className="flex flex-col items-center  justify-center  lg:mt-32 w-full   2xl:w-[1400px] lg:w-[1250px] mx-auto text-left md:px-5 md:mt-20 md:flex-row">
        <div className="relative  group mx-9 md:mx-0 ">
          <img src={img} alt="recreatation image " />
        </div>

        <div className="md:w-1/2 md:mx-0  mx-8 ">
          <h2 className="lg:text-5xl md:text-3xl text-[2.2rem] mb-4 font-bold lg:mb-6 md:mb-5 ">
            {title}
          </h2>
          <p className="lg:leading-7 md:text-lg md:mt-12">{para1}</p>
          <p className="my-6 md:text-lg lg:leading-7">{para2}</p>
        </div>
      </div>
    </div>
  );
};

export default flexReverse;
