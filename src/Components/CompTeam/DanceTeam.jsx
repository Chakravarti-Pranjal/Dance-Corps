import React from "react";
import DanceTeamCard from "./DanceTeamCard";

const danceTeam1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/DanceTeam1.png";
const danceTeam2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/DanceTeam2.png";
const danceTeam3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/DanceTeam3.png";
const danceTeam4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/DanceTeam4.png";

const DanceTeam = () => {
  return (
    <div className="w-full md:py-28">
      <div className=" lg:w-full md:w-[80%] mx-auto text-center ">
        <h1 className="lg:text-6xl md:text-3xl text-[1.8rem] font-bold ">
          Meet Our Competitive <br /> Dance Team
        </h1>
        <div className="flex justify-around cursor-pointer md:overflow-x-hidden overflow-x-scroll custom-scrollbar w-full h-full gap-10 mx-auto py-10 px-4 md:px-10 pt-24 lg:w-[1360px]  ">
          <DanceTeamCard
            img={danceTeam1}
            title="Micro-Mini"
            subtitle="Competitive Dance"
          />
          <DanceTeamCard
            img={danceTeam2}
            title="Micro-Mini"
            subtitle="Competitive Dance"
          />
          <DanceTeamCard
            img={danceTeam3}
            title="Micro-Mini"
            subtitle="Competitive Dance"
          />
          <DanceTeamCard
            img={danceTeam4}
            title="Micro-Mini"
            subtitle="Competitive Dance"
          />
        </div>
      </div>
    </div>
  );
};

export default DanceTeam;
