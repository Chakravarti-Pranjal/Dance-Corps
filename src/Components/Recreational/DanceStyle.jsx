import React from "react";
import DanceCard from "./DanceCard";

import class1 from "../../../public/assets/imgs/class1.svg";
import class2 from "../../../public/assets/imgs/class2.svg";
import class3 from "../../../public/assets/imgs/class3.svg";
import class4 from "../../../public/assets/imgs/class4.svg";
import class5 from "../../../public/assets/imgs/class5.svg";
import class6 from "../../../public/assets/imgs/class6.svg";
import class7 from "../../../public/assets/imgs/class7.svg";
import class8 from "../../../public/assets/imgs/class8.svg";

const DanceStyle = () => {
  return (
    <div className="w-full py-32">
      <div className="2xl:w-[70%] lg:w-[90%] mx-auto ">
        <h1 className="lg:text-6xl md:text-4xl text-[1.5rem] font-bold text-center">
          Dance Styles We Offer
        </h1>
        <p className="bg-[#FFD233DE] md:py-2 py-1  text-center rounded-full  mx-auto lg:my-8 my-3 md:text-base text-sm w-72">
          Something for Everyone!
        </p>

        <div className="grid lg:grid-cols-4 md:grid-cols-3 gap-8  mt-28">
          <DanceCard
            img={class1}
            title="Ballet"
            subtitle=" Focus on grace, technique, and discipline in this classic dance form. Ideal for improving posture, flexibility, and strength, "
          />
          <DanceCard
            img={class2}
            title="Hip-Hop"
            subtitle="Focus on grace, technique, and discipline in this classic dance form. Ideal for improving posture, flexibility, and strength"
          />
          <DanceCard
            img={class3}
            title="Jazz"
            subtitle="Focus on grace, technique, and discipline in this classic dance form. Ideal for improving posture, flexibility, and strength"
          />
          <DanceCard
            img={class4}
            title="Salsa"
            subtitle="Focus on grace, technique, and discipline in this classic dance form. Ideal for improving posture, flexibility, and strength"
          />
          <DanceCard
            img={class5}
            title="Ballet"
            subtitle="Focus on grace, technique, and discipline in this classic dance form. Ideal for improving posture, flexibility, and strength"
          />
          <DanceCard
            img={class6}
            title="Zumba"
            subtitle="Focus on grace, technique, and discipline in this classic dance form. Ideal for improving posture, flexibility, and strength"
          />
          <DanceCard
            img={class7}
            title="Ballroom"
            subtitle="Focus on grace, technique, and discipline in this classic dance form. Ideal for improving posture, flexibility, and strength"
          />
          <DanceCard
            img={class8}
            title="Swing"
            subtitle="Focus on grace, technique, and discipline in this classic dance form. Ideal for improving posture, flexibility, and strength"
          />
        </div>
      </div>
    </div>
  );
};

export default DanceStyle;
