import React from "react";
import TeamCard from "./TeamCard";

const cardImg1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/cardImg1.svg";
const cardImg2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/cardImg2.svg";
const cardImg3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/cardImg3.svg";
const cardImg4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/cardImg4.svg";

const Coaches = () => {
  return (
    <div className="w-full md:py-28  text-center py-20 relative">
      <div className="mx-auto text-center">
        <h1 className="text-6xllg:text-5xl md:text-3xl text-[2rem] font-bold">
          Intensive Training with <br className="" /> Expert Coaches
        </h1>
        <div className="flex  justify-around cursor-pointer  md:overflow-x-hidden overflow-x-scroll custom-scrollbar  w-full h-full lg:w-[1360px] md:gap-0 mx-auto py-10 px-10 gap-10">
          <TeamCard
            img={cardImg1}
            title="Micro-Mini "
            subTitle="Competitive Dance"
          />
          <TeamCard
            img={cardImg2}
            title="Full-Time Competitive "
            subTitle="Dance Programs"
          />
          <TeamCard
            img={cardImg3}
            title="Pre-Comp Team Dance "
            subTitle="Program"
          />
          <TeamCard
            img={cardImg4}
            title="Auditions for  "
            subTitle="Competitive Dance"
          />
        </div>
      </div>
    </div>
  );
};

export default Coaches;
