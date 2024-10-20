import React from "react";
const recreate =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/imgs/aboutRec.png";

const AboutRecDance = () => {
  return (
    <div
      className="w-full text-center  pt-12  overflow-x-hidden bg-[#F9F9F9] "
      name="recreational"
      id="recreational"
    >
      <div className="flex flex-col gap-10 items-center  justify-center    w-full   2xl:w-[1400px] lg:w-[1250px] mx-auto text-left md:px-5  md:flex-row">
        <div className="md:w-1/2 md:mx-0  mx-8 ">
          <h2 className="lg:text-5xl md:text-3xl text-[2.2rem] mb-4 font-bold lg:mb-6 md:mb-5 ">
            Recreational Dance Programs
          </h2>
          <p className="lg:leading-7 md:text-lg md:mt-12">
            Our Recreational Dance Program is perfect for dancers of all ages{" "}
            <br className="md:block hidden" />
            and skill levels who want to enjoy the fun and excitement of dance
            <br className="md:block hidden" /> in a relaxed, pressure-free
            environment. Whether you're a beginner {" "}
            <br className="md:block hidden" />
            or have some experience, we offer a variety of styles—like ballet,
             <br className="md:block hidden" />
             jazz, hip-hop, and contemporary—to help you discover your love {" "}
            <br className="md:block hidden" />
            for dance.
          </p>
          <p className="my-6 md:text-lg lg:leading-7">
            Designed to promote fitness, creativity, and social connection,{" "}
            <br className="md:block hidden" />
            recreational dance is all about enjoying movement without the{" "}
            <br className="md:block hidden" />
            commitment of competitions. Join us to make new friends,{" "}
            <br className="md:block hidden" />
             improve your flexibility and strength, and dance your way to confidence!
          </p>
        </div>
        <div className="relative  group mx-9 md:mx-0 md:w-[28vw] w-[80vw]">
          <img src={recreate} alt="recreatation image " />
        </div>
      </div>
    </div>
  );
};

export default AboutRecDance;
