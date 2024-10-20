import React from "react";
const about =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/compAbout.png";

const CompAbout = () => {
  return (
    <div
      className="w-full text-center pb-20  overflow-x-hidden bg-[#F9F9F9] "
      name="recreational"
      id="recreational"
    >
      <div className="flex flex-col items-center md:gap-16  justify-center   w-full   2xl:w-[1400px] lg:w-[1250px] mx-auto text-left md:px-5 md:mt-20 md:flex-row">
        <div className=" md:mx-0  mx-10 ">
          <h2 className="lg:text-5xl md:text-3xl text-[1.9rem] mb-4 font-bold lg:mb-6 md:mb-5 ">
            What Is Competitive <br className="hidden md:block" /> Dance
          </h2>
          <p className="lg:leading-7 md:text-lg md:mt-12">
            Competitive Dance is a performance-based dance style where{" "}
            <br className="md:block hidden" />
            dancers train rigorously to participate in local, regional, and
            national <br className="md:block hidden" />
            dance competitions. It blends athleticism with artistry, challenging{" "}
            <br className="md:block hidden" />
            dancers to perfect their techniques, build strength, and push their{" "}
            <br className="md:block hidden" />
            creative boundaries. Competitive teams perform a variety of styles{" "}
            <br className="md:block hidden" />
            including jazz, hip-hop, contemporary, ballet, and more, all while{" "}
            <br className="md:block hidden" />
            working towards precise choreography, synchronization, and
            expression.
          </p>
          <p className="my-6 md:text-lg lg:leading-7">
            Dancers not only hone their skills but also develop discipline,{" "}
            <br className="md:block hidden" />
            teamwork, and resilience as they prepare for high-stakes{" "}
            <br className="md:block hidden" />
            performances. With regular rehearsals, competitive dancers focus{" "}
            <br className="md:block hidden" />
            on technique, stage presence,
          </p>
        </div>
        <div className="relative  group mx-9 md:mx-0 md:w-[30vw] w-[80vw]">
          <img src={about} alt="recreatation image " />
        </div>
      </div>
    </div>
  );
};

export default CompAbout;
