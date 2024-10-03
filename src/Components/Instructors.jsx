import React from "react";
import { GoArrowUpRight } from "react-icons/go";

import instructor1 from "../../public/assets/imgs/instructor1.svg";
import instructor2 from "../../public/assets/imgs/instructor2.svg";
import instructor3 from "../../public/assets/imgs/instructor3.svg";
import instructor4 from "../../public/assets/imgs/instructor4.svg";

const tutors = [
  {
    img: instructor1,
    name: "Jane Doe",
    role: "Ballet Instructor",
    about: "With 15 years of experience in...",
  },
  {
    img: instructor2,
    name: "Sarah",
    role: "Hip Hop Instructor",
    about: "With 15 years of experience in...",
  },
  {
    img: instructor3,
    name: "Scofield",
    role: "Ballet Instructor",
    about: "With 15 years of experience in...",
  },
  {
    img: instructor4,
    name: "Bucher's",
    role: "Ballet Instructor",
    about: "With 15 years of experience in...",
  },
];

const Instructors = () => {
  return (
    <div className="w-full md:py-28 pb- text-center md:pb-52 py-20">
      <h1 className="md:text-6xl font-bold text-[2.2rem]">
        Meet Our Talented <p className="md:mt-2 -mt-2">Instructors</p>
      </h1>
      <div className="flex  justify-around  md:overflow-x-hidden overflow-x-scroll custom-scrollbar  w-full h-full lg:w-[1350px] md:gap-0 mx-auto py-10 px-10 gap-10">
        {tutors.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0  w-[20rem] sm:w-[23.5rem] lg:w-[18rem] xl:w-[18.5rem] mx-auto relative group transform transition-all duration-700 ease-in-out hover:scale-105"
          >
            {/* Image container */}
            <div className="w-full h-full">
              {" "}
              {/* Adjust the height here if needed */}
              <img
                src={item.img}
                alt={item.name}
                className="object-cover w-full h-full rounded-br-[2.4rem] rounded-bl-[2.4rem]" // Ensure image fills the container
              />
            </div>

            {/* Text container */}
            <div className="absolute bottom-0 w-full h-[200px] bg-custom-gradient2 rounded-br-[2.4rem] rounded-bl-[2.4rem] transition-all duration-700 ease-in-out delay-100 px-8 text-center">
              <div className="absolute bottom-7 left-10 text-white opacity-100">
                <p className="text-3xl">{item.name}</p>
                <p className="text-[#9B9B9B] text-sm">{item.role}</p>
                <p className="text-[#9B9B9B] text-sm">{item.about}</p>
                <p className="cursor-pointer text-[#FFD233] text-base flex items-center justify-center pt-2 gap-1 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-in-out delay-100">
                  Read more <GoArrowUpRight />
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Instructors;
