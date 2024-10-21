import React, { useState } from "react";
import { GoArrowUpRight } from "react-icons/go";

const instructor1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/instructor1.png";
const instructor2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/instructor2.png";
const instructor3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/instructor3.png";
const instructor4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/instructor4.png";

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
  const [selectedCard, setSelectedCard] = useState(null);
  const [image, setImage] = useState(null);

  const closeModal = () => {
    setSelectedCard(null);
  };

  return (
    <div className=" md:py-16 text-center lg:py-32 py-20 relative">
      <h1 className="md:text-6xl font-bold text-[2.2rem] pb-8">
        Meet Our Talented <p className="md:mt-2 -mt-2">Instructors</p>
      </h1>
      <div
        className="flex  lg:justify-between cursor-pointer xl:overflow-x-hidden overflow-x-scroll custom-scrollbar h-full w-full xl:w-[1350px] md:gap-5 mx-auto py-10 px-5 lg:px-10 gap-10 "
        onClick={() => setSelectedCard(true)}
      >
        {tutors.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0  w-[20rem] sm:w-[23.5rem] lg:w-[18rem] xl:w-[18.5rem] mx-auto relative group transform transition-all duration-700 ease-in-out hover:scale-105"
          >
            {/* Image container */}
            <div className="w-full h-full" onClick={() => setImage(item.img)}>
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
                  Read Bio <GoArrowUpRight />
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal to display instructor details */}
      {selectedCard && (
        <div
          className="w-full z-50 absolute top-0 left-0 flex justify-center h-full items-center"
          onClick={closeModal}
        >
          <div className="2xl:w-[35vw] lg:w-[38vw] w-10/12 mx-5 md:mx-auto shadow-lg rounded-[2.5rem]  md:pb-32 pb-8 z-50">
            <div className=" bg-[#FFD53C] md:py-[4vh] p-3 rounded-tr-[2.5rem] rounded-tl-[2.5rem] flex items-center justify-center">
              <div className="border-8 border-[#FFE37F] rounded-full ">
                <img
                  src={image}
                  alt=""
                  className="rounded-full w-32 h-32 object-fit"
                />
              </div>
            </div>
            <div className="bg-white rounded-br-3xl rounded-bl-3xl p-8 text-start">
              <h2 className="md:text-2xl font-semibold text-lg">Ms. Aja</h2>
              <p className="text-[#707070] mb-5">Instructor batata Program</p>
              <p className="md:text-base text-[12px]">
                Aja Sulack started dancing at five years old and continued
                taking dance classes or performing in dance groups or choirs
                through college. This love of dance led her to take a Jazzercise
                class in 2006 and she was immediately hooked.
              </p>
              <p className="md:my-6 my-3 md:text-base text-[12px]">
                As someone who didn’t like to work out, Jazzercise was perfect
                because it didn’t feel like a workout -{" "}
              </p>
              <p className="md:text-base text-[12px]">
                {" "}
                Looking to expand her dance fitness instructor options, she
                became a SHiNE Dance Fitness instructor in 2024. Her main goals
                as a fitness instructor are to give you an amazing workout, but
                to also have a ton of fun regardless of your fitness level and
                dance abilities. Her daughter started dancing at DAU in 2021 and
                Aja quickly followed,
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Instructors;
