import React from "react";
import team from "../../public/assets/imgs/team.svg";
import team2 from "../../public/assets/imgs/team2.svg";
import icon1 from "../../public/assets/imgs/icon1.png";
import icon4 from "../../public/assets/imgs/icon4.png";
import icon5 from "../../public/assets/imgs/icon5.png";

const Team = () => {
  return (
    <div
      className="w-full text-center pb-32 overflow-x-hidden bg-[#F9F9F9] "
      name="team"
      id="team"
    >
      <div className="grid md:grid-flow-row items-center justify-center lg:mt-32 mx-auto  w-full lg:w-[1400px]  text-left md:px-5  md:mt-20 md:flex-row">
        <div className="relative  group md:w-1/3 mx-6 lg:ml-28 md:order-1 order-2">
          <img
            src={team}
            alt="recreatation image "
            className="w-full h-full transition-opacity duration-700 ease-in-out  group-hover:opacity-0"
          />
          <img
            src={team2}
            alt="recreation image 2"
            className="absolute top-0 opacity-0 w-full h-full rounded-3xl transition-opacity duration-700 ease-in-out group-hover:opacity-100 "
          />
        </div>

        <div className="flex flex-col items-center justify-center md:w-1/2  md:mx-auto text-left md:px-5 md:gap-5 md:mt-20 md:flex-row md:order-2 order-1 mx-8 mt-24">
          <div className=" relative bottom-11">
            <h2 className="lg:text-5xl md:text-3xl font-bold lg:mb-6 md:mb-5 text-3xl mb-5 ">
              Competitive Team
            </h2>
            <p className="lg:leading-6 md:text-[16px] mb-8 text-justify">
              If you're passionate about dance and eager to take{" "}
              <br className="md:block hidden" />
              your skills to the next level, our competitive team could{" "}
              <br className="md:block hidden" />
              be the perfect fit. Compete in regional and national{" "}
              <br className="md:block hidden" /> events
            </p>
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

            <button className="rounded-full  bg-[#FFD233] hover:bg-yellow-500 border block  px-8 py-3 text-black lg:mt-8 lg:text-xl md:mt-8 mt-6">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
