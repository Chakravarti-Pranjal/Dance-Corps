import React from "react";
import { FaCheck } from "react-icons/fa";
import gridImage from "../../public/assets/imgs/grid1.svg";

const About = () => {
  return (
    <div
      className="w-full bg-[#F3F1F1] text-center lg:py-32 md:py-28 overflow-x-hidden"
      id="studio"
    >
      <div>
        <h1 className="text-6xl font-bold">About Our Studio</h1>
        <p className="mt-5">
          <i className="text-[#383737] text-xl ">
            {" "}
            A Place Where Passion Meets Dance
          </i>
        </p>

        <div className="flex flex-col items-center justify-center lg:mt-32 2xl:gap-20 lg:gap-8 w-full 2xl:w-[1400px] lg:w-[1150px] mx-auto text-left md:px-5 md:gap-5 md:mt-20 md:flex-row">
          <div className="w-1/2">
            <h2 className="lg:text-5xl md:text-3xl font-bold lg:mb-10 md:mb-5">
              Studio Overview:
            </h2>
            <p className="lg:leading-7 md:text-[15px]">
              Founded with a passion for dance, our studio has been serving the{" "}
              <br className="lg:block hidden" />
              community for over 10 years. We offer a wide variety of classes
              for all <br className="lg:block hidden" /> ages and skill levels,
              from beginners to advanced dancers. Our goal{" "}
              <br className="lg:block hidden" /> is to inspire confidence,
              creativity, and discipline through the art of{" "}
              <br className="lg:block hidden" /> dance. With our dedicated
              instructors, modern facilities, and{" "}
              <br className="lg:block hidden" /> welcoming community, we create
              a space where students can <br className="lg:block hidden" />{" "}
              thrive and express themselves.
            </p>
            <hr className="lg:mt-20 lg:block md:hidden" />

            <h2 className="lg:text-5xl font-bold lg:mb-10 lg:mt-8 md:mt-10 md:mb-5 md:text-3xl">
              Why Choose Us?
            </h2>
            <div className="leading-10">
              <p className="flex gap-3 items-center lg:leading-10  md:leading-5 ">
                <FaCheck className=" bg-green-600 text-white p-1 text-lg rounded-full lg:bottom-0 md:relative md:bottom-2" />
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
          <div className="w-1/2">
            <img src={gridImage} alt="gridImage" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
