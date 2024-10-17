import React from "react";
const team1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/team1.png";
const check =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/check.png";

const ExpectRec = () => {
  return (
    <div
      className="w-full text-center pb-12 overflow-x-hidden"
      name="recreational"
      id="recreational"
    >
      <div className="flex flex-col md:flex-row items-center justify-center lg:mt-32 md:mt-20 w-full  lg:w-[1200px] mx-auto text-left px-4 md:px-5 gap-10">
        {/* Text Section */}
        <div className="md:w-1/2 mx-6 md:mx-0">
          <h2 className="lg:text-5xl md:text-3xl text-[2.2rem] mb-4 font-bold lg:mb-6 md:mb-5">
            What to Expect from <br className="hidden md:block" /> Our Classes
          </h2>
          <div className="mt-12 space-y-7">
            <div className="flex gap-5 items-start">
              <img src={check} alt="" className="w-12" />
              <p>
                Engaging, small-group classes led by passionate
                <br className="hidden md:block" /> instructors
              </p>
            </div>
            <div className="flex gap-5 items-start">
              <img src={check} alt="" className="w-12" />
              <p>
                Personal attention to help you grow at your own
                <br className="hidden md:block" /> pace
              </p>
            </div>
            <div className="flex gap-5 items-start">
              <img src={check} alt="" className="w-12" />
              <p>
                A mix of technique, choreography, and freestyle
                <br className="hidden md:block" /> dancing
              </p>
            </div>
            <div className="flex gap-5 items-start">
              <img src={check} alt="" className="md:w-12 w-20" />
              <p>
                Opportunities to participate in studio events,
                <br className="hidden md:block" /> performances, and social
                gatherings (optional)
              </p>
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="relative group mx-6 md:mx-0  w-[80vw] md:w-[30vw]">
          <img
            src={team1}
            alt="recreational image"
            className="w-full h-auto object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default ExpectRec;
