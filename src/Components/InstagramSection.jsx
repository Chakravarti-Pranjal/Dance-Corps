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

const InstagramSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="w-full py-40 text-center">
      <div className="">
        <h1 className="text-6xl font-semibold">Follow Us on Instagram</h1>
        <p className="italic text-xl my-7 text-[#383737]">
          Stay inspired with daily posts featuring dancers, studio events, and{" "}
          <br /> sneak peeks of upcoming performances.
        </p>

        <div className="mx-auto bg-gradient-to-b from-[#ffffff] from-5% to-[#F9F9F9] to-100% p-20  lg:w-9/12 mt-20 rounded-bl-3xl rounded-br-3xl flex text-center gap-8 object-contain">
          <div className="relative">
            {/* First image (iPhone) */}
            <img src={iphone} alt="iPhone" className="relative z-10" />

            {/* Second image (insta1) as the content inside the iPhone */}
            <div
              className="absolute inset-0 z-0 flex justify-center items-center"
              onMouseEnter={() => setIsHovered(true)} // Set to true on mouse enter
              onMouseLeave={() => setIsHovered(false)} // Set to false on mouse leave
            >
              {/* Show video if hovered, else show the image */}
              {isHovered ? (
                <video
                  src={video1}
                  autoPlay
                  loop
                  muted
                  className="absolute top-0 left-[0.7rem] h-[33.5rem] rounded-tl-[2.8rem] rounded-tr-[2.8rem]"
                  onMouseLeave={() => setIsHovered(false)} // Stop playing when the mouse leaves
                />
              ) : (
                <img
                  src={insta1}
                  alt="Instagram content"
                  className="absolute top-0 left-[0.7rem] rounded-tl-[2.8rem] rounded-tr-[2.8rem] h-[33.5rem]"
                />
              )}
            </div>
          </div>

          <div className="relative">
            {/* First image (iPhone) */}
            <img src={iphone} alt="" className="relative z-10" />

            {/* Second image (insta1) as the content inside the iPhone */}
            <div className="absolute inset-0 z-0 flex justify-center items-center">
              <img
                src={insta2}
                alt=""
                className="absolute top-0 left-[0.6rem] rounded-tl-[2.8rem] rounded-tr-[2.8rem] h-[33.8rem]"
              />
              <video src={video2}></video>
            </div>
          </div>

          <div className="relative">
            {/* First image (iPhone) */}
            <img src={iphone} alt="" className="relative z-10" />

            {/* Second image (insta1) as the content inside the iPhone */}
            <div className="absolute inset-0 z-0 flex justify-center items-center">
              <img
                src={insta3}
                alt=""
                className="absolute top-0 left-[0.65rem] rounded-tl-[3rem] rounded-tr-[3rem] h-[33.5rem]"
              />
              <video src={video3}></video>
            </div>
          </div>

          <div className="relative z-50">
            {/* First image (iPhone) */}
            <img src={iphone} alt="" className="relative z-30" />

            {/* Second image (insta1) as the content inside the iPhone */}
            <div className="absolute inset-0 z-20 flex justify-center items-center">
              <img
                src={gradient}
                alt=""
                className="absolute top-0 left-[0.6rem] rounded-tl-[3rem] rounded-tr-[2.2rem] h-[33.5rem] z-10 pointer-events-none"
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
