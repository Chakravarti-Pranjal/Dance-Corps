import React from "react";
const team1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/team1.svg";
const check =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/check.svg";

const ExpectRec = () => {
  return (
    <div
      className="w-full text-center  pb-12  overflow-x-hidden  "
      name="recreational"
      id="recreational"
    >
      <div className="flex flex-col items-center  justify-center  lg:mt-32 w-full   2xl:w-[1400px] lg:w-[1250px] mx-auto text-left md:px-5 md:mt-20 md:flex-row">
        <div className="md:w-1/2 md:mx-0  mx-8 ">
          <h2 className="lg:text-5xl md:text-3xl text-[2.2rem] mb-4 font-bold lg:mb-6 md:mb-5 ">
            What to Expect from <br /> Our Classes
          </h2>
          <div className="mt-12">
            <div className="flex gap-5 items-center my-7">
              <div>
                <img src={check} alt="" className="w-12" />
              </div>
              <p>
                Engaging, small-group classes led by passionate <br />{" "}
                instructors
              </p>
            </div>
            <div className="flex gap-5 items-center my-7">
              <div>
                <img src={check} alt="" className="w-12" />
              </div>
              <p>
                Personal attention to help you grow at your own <br /> pace
              </p>
            </div>
            <div className="flex gap-5 items-center my-7">
              <div>
                <img src={check} alt="" className="w-12" />
              </div>
              <p>
                A mix of technique, choreography, and freestyle <br /> dancing
              </p>
            </div>
            <div className="flex gap-5 items-center my-7">
              <div>
                <img src={check} alt="" className="w-12" />
              </div>
              <p>
                Opportunities to participate in studio events, <br />{" "}
                performances, and social gatherings (optional)
              </p>
            </div>
          </div>
        </div>
        <div className="relative  group mx-9 md:mx-0  w-[35%]">
          <img src={team1} alt="recreatation image " />
        </div>
      </div>
    </div>
  );
};

export default ExpectRec;
