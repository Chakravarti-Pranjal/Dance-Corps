import React from "react";
import iphone from "../../public/assets/iphone.svg";
import insta1 from "../../public/assets/insta1.svg";
import insta2 from "../../public/assets/insta2.svg";
import insta3 from "../../public/assets/insta3.svg";
import gradient from "../../public/assets/gradient.svg";

const InstagramSection = () => {
  return (
    <div className="w-full py-40 text-center">
      <div className="">
        <h1 className="text-6xl font-semibold">Follow Us on Instagram</h1>
        <p className="italic text-xl my-7 text-[#383737]">
          Stay inspired with daily posts featuring dancers, studio events, and{" "}
          <br /> sneak peeks of upcoming performances.
        </p>

        <div className="mx-auto bg-gradient-to-b from-[#ffffff] from-5% to-[#F9F9F9] to-100% p-20  w-9/12 mt-20 rounded-bl-3xl rounded-br-3xl flex text-center gap-8 object-contain">
          <div className="relative">
            <img src={iphone} alt="" className="z-50" />
            <div className=" w-full absolute top-0">
              <img
                src={insta1}
                alt=""
                className="absolute top-0 left-[0.72rem] rounded-tl-3xl rounded-tr-3xl -z-0 h-[30rem]"
              />
            </div>
          </div>
          <div className="relative">
            <img src={iphone} alt="" className="z-50" />
            <img
              src={insta2}
              alt=""
              className="absolute top-0 -z-0 h-[30rem]"
            />
          </div>
          <div className="relative">
            <img src={iphone} alt="" className="z-50" />
            <img
              src={insta3}
              alt=""
              className="absolute top-0 -z-0 h-[30rem]"
            />
          </div>
          <div className="relative">
            <img src={iphone} alt="" className="z-50" />
            <img
              src={gradient}
              alt=""
              className="absolute top-0 -z-0   h-[30rem]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramSection;
