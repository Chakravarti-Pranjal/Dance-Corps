import React from "react";

const recreate =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/recreate1.png";
const recreate2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/recreate2.png";
const icon1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/icon1.png";
const icon2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/icon2.png";
const icon3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/icon3.png";
import { NavLink } from "react-router-dom";

const RecreationalDance = () => {
  return (
    <div
      className="w-full text-center  overflow-x-hidden bg-[#F9F9F9] "
      name="recreational"
      id="recreational"
    >
      <div className="flex flex-col md:top-0 gap-20 lg:items-center  lg:justify-center   2xl:mt-32 lg:mt-16 w-full   2xl:w-[1400px] lg:w-[1200px] mx-auto text-left md:px-10 md:mt-20 md:flex-row">
        <div className=" md:mx-0  mx-8 ">
          <h2 className="2xl:text-5xl lg:text-4xl md:text-3xl text-[2.2rem] mb-4 font-bold lg:mb-6 md:mb-5">
            Recreational Dance <br className="hidden md:block" /> Programs
          </h2>
          <p className="2xl:leading-7 2xl:mt-12 2xl:text-lg md:mt-8">
            Our recreational dance program introduces students to the <br />
            fundamentals and terminology of various dance styles. Classes{" "}
            <br className="hidden lg:block" />
            are organized by age and prior experience, ensuring a suitable{" "}
            <br className="hidden lg:block" />
            learning environment for everyone. Each program follows a{" "}
            <br className="hidden lg:block" />
            structured syllabus to maintain a high standard of instruction.
          </p>
          <p className="my-6 2xl:text-lg lg:leading-7">
            Students also have the exciting opportunity to showcase their{" "}
            <br className="hidden lg:block" />
            progress in a year-end performance, held in June at the Living{" "}
            <br className="hidden lg:block" />
            Arts Centre in Mississauga.
          </p>
          <p className="mt-5 2xl:text-lg lg:leading-7 ">
            Our recreational program introduces students to popular dance{" "}
            <br className="hidden lg:block" />
            styles, including jazz, hip hop, ballet, tap, acrobatics, and
            lyrical. <br className="hidden lg:block" />
            It’s a fantastic way to stay active and have fun!
          </p>
          {/* <div>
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
          </div> */}
          {/* <p className="mt-8 text-lg ">
            Stay fit, make new friends, and express yourself through{" "}
            <br className="md:block hidden" /> dance.
          </p> */}

          <NavLink to="/recreational-dance">
            <button className="rounded-full  bg-[#FFD233] border block hover:bg-yellow-500  px-8 py-3 text-black lg:mt-8 lg:text-xl md:mt-8 my-6">
              Learn More
            </button>
          </NavLink>
        </div>
        <div className="relative  group mx-9 md:mx-0 2xl:w-[25rem] lg:w-[22rem] md:w-[250vw]">
          <img
            src={recreate}
            alt="recreatation image "
            className=" transition-opacity object-cover duration-700 ease-in-out  group-hover:opacity-0 "
          />
          <img
            src={recreate2}
            alt="recreation image 2"
            className="absolute top-0 opacity-0 object-cover  rounded-3xl transition-opacity duration-700 ease-in-out group-hover:opacity-100 border"
          />
        </div>
      </div>
    </div>
  );
};

export default RecreationalDance;
