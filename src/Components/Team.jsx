import React from "react";
const team1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/team1.png";
const team2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/team2.png";
const icon1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/icon1.png";
const icon4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/icon4.png";
const icon5 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/icon5.png";
import { NavLink } from "react-router-dom";

const Team = () => {
  return (
    <div
      className="w-full text-center pb-32 overflow-x-hidden bg-[#F9F9F9]"
      id="team"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center lg:mt-32 md:mx-auto w-full 2xl:w-[1100px] lg:w-[1000px] text-left md:px-5 md:mt-20 md:gap-0 gap-8 px-10 ">
        <div className="relative group 2xl:w-[25rem] lg:w-[20rem] md:w-[40vw] order-2 ">
          <img
            src={team1}
            alt="recreatation image"
            className="transition-opacity object-cover duration-700 ease-in-out group-hover:opacity-0"
          />
          <img
            src={team2}
            alt="recreation image 2"
            className="absolute top-0 opacity-0 object-cover rounded-3xl transition-opacity duration-700 ease-in-out group-hover:opacity-100"
          />
        </div>

        <div className="2xl:w-[40rem] lg:right-20 lg:w-[40rem] relative  w-full md:order-2 order-1 ">
          <h2 className="2xl:text-5xl lg:text-4xl md:text-3xl font-bold lg:mb-10 md:mb-5 text-4xl mb-5 mt-10">
            Competitive Team
          </h2>
          <p className="lg:leading-7  2xl:text-lg mb-8 md:text-start  text-justify">
            Our competitive program offers intensive training that challenges{" "}
            <br className="hidden md:block" />
            dancers across various disciplines. Known for our exceptional{" "}
            <br className="hidden md:block" />
            technique and choreography, The Dance Corps has earned a strong{" "}
            <br className="hidden md:block" />
            reputation. Our positive and supportive team culture shines through
            in <br className="hidden md:block" />
            the outstanding results our dancers achieve at competitions. We{" "}
            <br className="hidden md:block" />
            compete in a range of styles, including ballet, jazz, lyrical, tap,{" "}
            <br className="hidden md:block" />
            contemporary, acrobatics, and pointe.
          </p>

          <p className="my-8 2xl:text-lg lg:leading-7 text-justify">
            The Dance Corps provides both full-time and part-time
            <br className="hidden md:block" />
             competitive programs tailored to meet the  needs of 
            <br className="hidden md:block" />
            aspiring dancers.
          </p>

          <NavLink to="/competitive-team">
            <button className="rounded-full bg-[#FFD233] hover:bg-yellow-500 border block px-8 py-3 text-black lg:mt-8 lg:text-xl md:mt-8 mt-6">
              Learn More
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Team;
