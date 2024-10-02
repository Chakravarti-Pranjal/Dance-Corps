import React, { useState } from "react";
import iphone from "../../public/assets/imgs/iphone.svg";

import insta1 from "../../public/assets/imgs/insta1.svg";
import insta2 from "../../public/assets/imgs/insta2.svg";
import insta3 from "../../public/assets/imgs/insta3.svg";
import gradient from "../../public/assets/imgs/gradient.svg";
import video1 from "../../public/assets/videos/insta1.mp4";
import video2 from "../../public/assets/videos/insta2.mp4";
import video3 from "../../public/assets/videos/insta3.mp4";
import video4 from "../../public/assets/videos/insta4.mp4";
import { PiInstagramLogoBold } from "react-icons/pi";
import { NavLink } from "react-router-dom";
import Iphone from "./Iphone";

const InstagramSection = () => {
  return (
    <div className="w-full py-16 md:py-40 text-center">
      <div className="">
        <h1 className="md:text-6xl ms:font-semibold font-bold text-3xl">
          Follow Us on Instagram
        </h1>
        <p className="italic md:text-xl my-7 text-[#383737] text-[14px] px-10">
          Stay inspired with daily posts featuring dancers, studio events, and{" "}
          <br className="md:block hidden" /> sneak peeks of upcoming
          performances.
        </p>

        <div className="mx-auto bg-gradient-to-b from-[#ffffff] from-5% to-[#F9F9F9] to-100% py-20 px-12  2xl:w-9/12 md:mt-20 -mt-10 rounded-bl-3xl rounded-br-3xl flex text-center gap-8 object-contain lg:overflow-x-hidden overflow-x-scroll ">
          {/* first reel */}
          <Iphone video={video1} instaImg={insta1} />

          {/* second reel */}
          <Iphone video={video2} instaImg={insta2} />

          {/* third reel */}
          <Iphone video={video3} instaImg={insta3} />
          {/* fourth reel */}
          <div className="relative z-40">
            {/* First image (iPhone) */}
            <img
              src={iphone}
              alt=""
              className="relative z-30 cursor-pointer w-[90vw] max-w-[18rem] h-auto"
            />

            {/* Second image (insta1) as the content inside the iPhone */}
            <div className="absolute inset-0 z-20 flex justify-center items-center">
              <img
                src={gradient}
                alt=""
                className="absolute top-0  rounded-tl-[3rem] rounded-tr-[2.2rem] h-[96%] w-[96%] z-10 pointer-events-none"
              />
              <video
                src={video4}
                autoPlay
                loop
                muted
                className="absolute top-0 left-0 h-[32.9rem] rounded-tl-[2.8rem] rounded-tr-[2.8rem] z-0 pointer-events-none"
              ></video>

              {/* Text and Button */}
              <div className="text-white text-center flex flex-col items-center justify-center z-30 relative bottom-8 right-2">
                <PiInstagramLogoBold className="text-7xl text-center" />
                <p>@thedancecorps</p>
                <NavLink
                  to=""
                  target="_blank"
                  className="rounded-3xl cursor-pointer p-3 px-8 text-sm mt-2 text-black hover:bg-yellow-600 z-40 bg-white"
                >
                  Watch Videos
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramSection;
