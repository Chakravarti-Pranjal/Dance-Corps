import React from "react";
import DanceTeamCard from "./DanceTeamCard";

const danceTeam1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/DanceTeam1.svg";
const danceTeam2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/DanceTeam2.svg";
const danceTeam3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/DanceTeam3.svg";
const danceTeam4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/DanceTeam4.svg";

const DanceTeam = () => {
  return (
    <div className="w-full py-28">
      <div className="w-[80%] mx-auto text-center ">
        <h1 className="text-6xl font-bold ">
          Meet Our Competitive <br /> Dance Team
        </h1>
        <div className="mt-28 flex justify-center  items-center gap-10 mx-auto">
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
