import React from "react";
import recreate from "../../public/assets/imgs/recreate.svg";
import recreate2 from "../../public/assets/imgs/recreate2.svg";
import icon1 from "../../public/assets/imgs/icon1.png";
import icon2 from "../../public/assets/imgs/icon2.png";
import icon3 from "../../public/assets/imgs/icon3.png";

const RecreationalDance = () => {
  return (
    <div
      className="w-full text-center  py-12  overflow-x-hidden bg-[#F9F9F9]"
      name="recreational"
      id="recreational"
    >
      <div className="flex flex-col items-center justify-center  lg:mt-32 w-full   2xl:w-[1400px] lg:w-[1250px] mx-auto text-left md:px-5 md:mt-20 md:flex-row">
        <div className="md:w-1/2 md:mx-0  mx-8">
          <h2 className="lg:text-5xl md:text-3xl text-[2.2rem] mb-4 font-bold lg:mb-6 md:mb-5">
            Recreational Dance Programs
          </h2>
          <p className="lg:leading-6 md:text-[16px]">
            Join our Recreational Dance Programs for a fun, flexible, <br />
            and creative dance experience! Perfect for all ages and <br />
            skill levels, our classes range from ballet to hip-hop, <br />
            offering something for everyone.
          </p>
          <h2 className="lg:text-5xl font-bold lg:mb-10 lg:mt-16 md:mt-10 md:mb-5 md:text-3xl text-2xl mt-8 mb-3">
            Why Choose Us?
          </h2>
          <div className="">
            <p className="flex gap-3 items-center lg:leading-10  md:leading-5 mb-5 md:text-lg text-[16px]">
              <img src={icon1} alt="" />
              <span className="leading-6">
                <span className="font-semibold ">Variety of Styles: </span>
                Explore different dance forms at{" "}
                <br className="md:block hidden" /> your own pace.
              </span>
            </p>
            <p className="flex gap-3 items-center mb-5 md:text-lg text-[16px]">
              <img src={icon2} alt="" />
              <span className="leading-6">
                <span className="font-semibold">Flexible Schedule: </span>
                Convenient evening <br className="md:block hidden" /> and
                weekend classes.
              </span>
            </p>
            <p className="flex gap-3 items-center mb-5 md:text-lg text-[16px]">
              <img src={icon3} alt="" />
              <span className="leading-6">
                <span className="font-semibold">All Ages Welcome: </span>
                Children, teens, and adults <br className="md:block hidden" />{" "}
                are invited!
              </span>
            </p>
          </div>
          <p className="mt-8 text-lg ">
            Stay fit, make new friends, and express yourself through{" "}
            <br className="md:block hidden" /> dance.
          </p>

          <button className="rounded-full  bg-[#FFD233] border block hover:bg-yellow-500  px-8 py-3 text-black lg:mt-8 lg:text-xl md:mt-8 my-6">
            Learn More
          </button>
        </div>
        <div className="relative  group mx-9 md:mx-0">
          <img
            src={recreate}
            alt="recreatation image "
            className="w-full h-full transition-opacity duration-700 ease-in-out  group-hover:opacity-0 "
          />
          <img
            src={recreate2}
            alt="recreation image 2"
            className="absolute top-0 opacity-0 w-full h-full rounded-3xl transition-opacity duration-700 ease-in-out group-hover:opacity-100 "
          />
        </div>
      </div>
    </div>
  );
};

export default RecreationalDance;
