import React from "react";
import DanceCard from "./DanceCard";

const class1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/class1.svg";
const class2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/class2.svg";
const class3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/class3.svg";
const class4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/class4.svg";
const class5 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/class5.svg";
const class6 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/class6.svg";
const class7 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/class7.svg";
const class8 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/class8.svg";

const DanceStyle = () => {
  return (
    <div className="w-full md:py-32 py-6">
      <div className="2xl:w-[70%] lg:w-[90%] mx-auto ">
        <h1 className="lg:text-6xl md:text-4xl text-[1.8rem] font-bold text-center">
          Dance Styles We Offer
        </h1>
        <p className="bg-[#FFD233DE] md:py-2 py-1  text-center rounded-full  mx-auto lg:my-8 my-3 md:text-base text-sm w-72">
          Something for Everyone!
        </p>

        <div className="grid  xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-8  mt-28 mx-10">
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
