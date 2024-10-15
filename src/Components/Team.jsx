import React from "react";
const team1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/team1.svg";
const team2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/team2.svg";
const icon1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/icon1.svg";
const icon4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/icon4.svg";
const icon5 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/icon5.svg";
import { NavLink } from "react-router-dom";

const Team = () => {
  return (
    <div
      className="w-full text-center pb-32 overflow-x-hidden bg-[#F9F9F9] "
      id="team"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:items-center lg:justify-center lg:mt-32 mx-auto w-full lg:w-[1250px] 2xl:w-[1400px]  text-left md:px-5  md:mt-20 md:flex-row">
        <div className="relative group md:top-0 md:order-1 order-2 lg:p-10 md:p-4 p-10 md:mx-5 md:w-full ">
          <img 
            src={team1}
            alt="recreation image"
            className="w-full h-auto transition-opacity duration-700 ease-in-out group-hover:opacity-0 md:w-[25rem]"
          />
          <img
            src={team2}
            alt="recreation image 2"
            className=" absolute top-0 left-0 w-full h-auto   rounded-3xl transition-opacity duration-700 ease-in-out opacity-0 group-hover:opacity-100 md:w-[25rem] "
          />
        </div>

        <div className="flex flex-col  lg:items-center justify-center mx-10  lg:mx-12 text-left lg:px-5 md:gap-5 md:mt-20 md:flex-row md:order-2 order-1  mt-24">
          <div className=" relative bottom-11">
            <h2 className="lg:text-5xl md:text-3xl font-bold lg:mb-10 md:mb-5 text-3xl mb-5 ">
              Competitive Team
            </h2>
            <p className="lg:leading-7 md:text-lg mb-8 md:text-start text-justify">
              Our competitive program offers intensive training that challenges{" "}
              <br className="hidden lg:block" />
              dancers across various disciplines. Known for our exceptional{" "}
              <br className="hidden lg:block "/>
              technique and choreography, The Dance Corps has earned a strong{" "}
              <br className="hidden lg:block"/>
              reputation. Our positive and supportive team culture shines
              through in <br className="hidden lg:block" />
              the outstanding results our dancers achieve at competitions. We{" "}
              <br className="hidden md:block" />
              compete in a range of styles, including ballet, jazz, lyrical,
              tap, <br className="hidden lg:block" />
              contemporary, acrobatics, and pointe.
            </p>

            <p className="my-8 md:text-lg lg:leading-7">
              The Dance Corps provides both full-time{" "}
              <br className="hidden lg:block" />
              and part-time competitive programs tailored to meet the needs of
              aspiring <br className="hidden lg:block" />
              dancers.
            </p>

            {/* <div>
              <h2 className="lg:text-5xl font-bold lg:mb-10 lg:mt-16 md:mt-10 md:mb-5 md:text-3xl text-[1.4rem] mb-3">
                Why Choose Us?
              </h2>
              <div className="">
                <p className="flex gap-3 items-center lg:leading-10  md:leading-5 mb-5 md:text-lg">
                  <img
                    src={icon1}
                    alt=""
                    className="relative bottom-3 mx:bottom-0"
                  />
                  <span className="leading-6">
                    <span className="font-semibold"> Advanced Training: </span>
                    Improve technique, precision,{" "}
                    <br className="md:block hidden" /> and performance skills.
                  </span>
                </p>
                <p className="flex gap-3 items-center mb-5 md:text-lg">
                  <img
                    src={icon4}
                    alt=""
                    className="relative bottom-3 md:bottom-0"
                  />
                  <span className="leading-6">
                    <span className="font-semibold"> Achieve Greatness: </span>
                    Experience the thrill of <br className="md:block hidden" />{" "}
                    competing and winning in front of live audiences.
                  </span>
                </p>
                <p className="flex gap-3 items-center mb-5 md:text-lg">
                  <img
                    src={icon5}
                    alt=""
                    className="relative bottom-3 md:bottom-0"
                  />
                  <span className="leading-6">
                    <span className="font-semibold"> Build Confidence: </span>
                    Gain stage experience and <br className="md:block hidden" />{" "}
                    develop leadership and teamwork skills.
                  </span>
                </p>
              </div>
              <p className="mt-8 text-lg">
                Stay fit, make new friends, and express yourself through{" "}
                <br className="md:block hidden" /> dance.
              </p>
            </div> */}

            <NavLink to="/competitive-team">
              <button className="rounded-full  bg-[#FFD233] hover:bg-yellow-500 border block  px-8 py-3 text-black lg:mt-8 lg:text-xl md:mt-8 mt-6">
                Learn More
              </button>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
