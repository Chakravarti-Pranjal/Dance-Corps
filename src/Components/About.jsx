import React from "react";
import { FaCheck } from "react-icons/fa";

const gridImage =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/about.png";

const About = () => {
  return (
    <div
      className="w-full bg-[#F3F1F1] text-center lg:py-32 md:py-28 py-20 overflow-x-hidden"
      id="studio"
    >
      <div>
        <h1 className="md:text-6xl text-4xl font-bold">About Our Studio</h1>
        <p className="md:mt-5">
          <i className="text-[#383737] md:text-xl text-[13px]">
            {" "}
            A Place Where Passion Meets Dance
          </i>
        </p>

        <div className="flex flex-col lg:items-center md:top-0 lg:justify-center lg:mt-32 2xl:gap-20 lg:gap-8 w-full 2xl:w-[1400px] lg:w-[1150px] mx-auto text-left md:px-5 md:gap-5 md:mt-20 md:flex-row">
          <div className="md:w-1/2 mx-8">
            <h2 className="lg:text-5xl md:text-3xl font-bold lg:mb-10 md:mb-5 mt-8 text-xl mb-2 ">
              Studio Overview:
            </h2>
            <p className="lg:leading-7 md:text-left md:text-lg text-justify">
              At The Dance Corps, we take pride in unlocking potential and
              igniting <br className=" hidden " />
              creativity in every student. Our mission is to nurture a passion
              for <br className=" hidden" /> dance by providing an outlet for
              self-expression and artistic growth.
            </p>
            <p className="lg:leading-7 md:text-left md:text-lg text-justify mt-5">
              At TDC we’re dedicated to helping students reach their full
              potential <br className=" hidden " />
              by stimulating their minds, positively challenging their
              abilities, and <br className=" hidden " />
              supporting them in achieving their goals. Beyond offering{" "}
              <br className=" hidden " />
              professional-level training, we strive to create an environment
              that <br className=" hidden " />
              fosters team spirit and imparts life lessons that extend far
              beyond <br className=" hidden " />
              the stage, preparing students for success in all areas of life.
            </p>
            <hr className="lg:mt-20  md:hidden" />

            <h2 className="lg:text-5xl font-bold lg:mb-10 lg:mt-12 md:mt-10 md:mb-5 md:text-3xl mt-10 text-xl mb-3">
              Why Choose Us?
            </h2>
            <div className="leading-10 text-lg">
              <p className="flex gap-3 md:items-center lg:leading-10  md:leading-5 ">
                <FaCheck className=" bg-green-600 text-white p-1 text-lg rounded-full lg:top-0 relative md:bottom-2  top-3" />
                Certified instructors with years of experience
              </p>
              <p className="flex gap-3 items-center ">
                <FaCheck className=" bg-green-600 text-white p-1 text-lg rounded-full" />
                State-of-the-art facilities
              </p>
              <p className="flex gap-3 items-center ">
                <FaCheck className=" bg-green-600 text-white p-1 text-lg rounded-full" />
                Supportive and inclusive environment
              </p>
              <p className="flex gap-3 items-center ">
                <FaCheck className=" bg-green-600 text-white p-1 text-lg rounded-full" />
                Classes for all ages and styles
              </p>
            </div>
          </div>
          <div className="md:w-1/2 mx-8 mt-5">
            <img src={gridImage} alt="gridImage" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
