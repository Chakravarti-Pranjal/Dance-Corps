import React from "react";
import TeamCard from "./TeamCard";

import cardImg1 from "../../../public/assets/imgs/cardImg1.svg";
import cardImg2 from "../../../public/assets/imgs/cardImg2.svg";
import cardImg3 from "../../../public/assets/imgs/cardImg3.svg";
import cardImg4 from "../../../public/assets/imgs/cardImg4.svg";

const Coaches = () => {
  return (
    <div className="w-full py-24">
      <div className="mx-auto text-center">
        <h1 className="text-6xl font-bold">
          Intensive Training with <br className="" /> Expert Coaches
        </h1>
        <div className="flex 2xl:w-[80%] mx-auto mt-28 gap-8">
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
