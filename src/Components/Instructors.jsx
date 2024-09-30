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
    <div className="w-full py-28 pb- text-center pb-52">
      <h1 className="text-6xl font-bold">
        Meet Our Talented <p className="mt-2">Instructors</p>
      </h1>

      <div className="flex justify-around mt-24 lg:w-[1400px] mx-auto">
        {tutors.map((item, index) => (
          <>
            <div
              key={index}
              className="w-[20rem] sm:w-[23.5rem] lg:w-[18rem] xl:w-[28.5rem] mx-auto relative group transform transition-all duration-700 ease-in-out hover:scale-105"
            >
              <img
                src={item.img}
                alt={item.name}
                className=" object-cover rounded-br-[2.4rem] rounded-bl-[2.4rem]"
              />

              <div className="p-20 absolute bottom-0 w-[91.5%] h-1/2 bg-custom-gradient2 rounded-br-[2.4rem] rounded-bl-[2.4rem] transition-all duration-700 ease-in-out delay-100 px-20 text-center">
                <div className="absolute bottom-7 left-10 text-white opacity-100">
                  <p className="text-3xl">{item.name}</p>
                  <p className="text-[#9B9B9B] text-sm">{item.role}</p>
                  <p className="text-[#9B9B9B] text-sm">{item.about}</p>
                  <p className="cursor-pointer text-[#FFD233] text-base flex items-center justify-center pt-2 gap-1 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-in-out delay-100 ">
                    Read more <GoArrowUpRight />
                  </p>
                </div>
              </div>
            </div>
          </>
        ))}
      </div>
    </div>
  );
};

export default Instructors;
