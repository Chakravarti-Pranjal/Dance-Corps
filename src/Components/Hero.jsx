import React from "react";
import heroVideo from "../../public/assets/videos/hero-video.mp4";

const Hero = () => {
  return (
    <div
      className="w-full text-white text-center overflow-hidden lg:h-[750px] md:h-[450px] h-[310px]"
      id="home"
      name="home"
    >
      <div className="relative lg:-top-28 md:bottom-52 bottom-80">
        <div className="object-contain place-content-center   h-[860px]">
          <video
            src={heroVideo}
            autoPlay
            loop
            muted
            className="w-full z-10 "
          ></video>
        </div>
      </div>
      <div className="w-full bg-custom-gradient p-20 z-40 text-center relative flex flex-col gap-2  lg:leading-10 lg:h-[800px] lg:bottom-[860px] md:bottom-[860px] md:h-[28rem] bottom-[880px] ">
        <h1 className="font-extrabold md:mb-3 lg:text-7xl lg:pt-64 md:text-[2.6rem] md:pt-24 text-[1.47rem] mt-10">
          Dance Your Heart Out
        </h1>
        <i className="lg:text-2xl md:text-[1.4rem] text-[14px] ">
          Step into our studio and experience the joy of{" "}
          <br className="hidden md:block" /> movement
        </i>
        <button className="rounded-full bg-[#FFD23330] border-[#FFD233] border block mx-auto md:px-8 md:py-4 hover:bg-yellow-400 hover:text-black lg:mt-12 lg:text-xl md:mt-8 px-5 py-1 mt-2">
          Explore Classes
        </button>
      </div>
    </div>
  );
};

export default Hero;
