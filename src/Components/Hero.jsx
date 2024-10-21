import React from "react";
const heroVideo =
  "https://storageaccountzampl852f.blob.core.windows.net/thedance/assets/videos/hero-video.mp4";

const Hero = () => {
  return (
    <div
      className="w-full text-white text-center overflow-hidden 2xl:h-[650px] xl:h-[500px] lg:h-[650px] md:h-[550px] h-[310px]"
      id="home"
      name="home"
    >
      <div className="relative lg:-top-[5rem] md:bottom-32 bottom-64">
        <div className="object-fit place-content-center xl:h-[650px]  h-[860px]">
          <video
            src={heroVideo}
            autoPlay
            loop
            muted
            className="w-full z-10 lg:scale-100 md:scale-130 scale-150"
          ></video>
        </div>
      </div>
      <div className="w-full bg-custom-gradient px-18 py-20  z-40 text-center relative flex flex-col gap-2  lg:leading-10 xl:h-[870px] lg:h-[800px] lg:bottom-[860px] md:bottom-[860px] md:h-[550px] bottom-[880px] ">
        <h1 className="font-extrabold md:mb-3 2xl:pt-96 xl:pt-[17rem] lg:text-7xl lg:pt-64 md:text-[3.5rem] md:pt-24 text-[1.8rem] mt-20">
          Dance Your Heart Out
        </h1>
        <i className="lg:text-2xl md:text-[1.4rem] text-[14px] px-20 lg:my-0 md:-my-3">
          Step into our studio and experience the joy of{" "}
          <br className="hidden md:block" /> movement
        </i>
        <button className="rounded-full bg-[#FFD23330] border-[#FFD233] border block mx-auto md:px-8 md:py-4 hover:bg-yellow-400 hover:text-black lg:mt-5 lg:text-xl md:mt-6 px-5 py-2 mt-1">
          Explore Classes
        </button>
      </div>
    </div>
  );
};

export default Hero;
