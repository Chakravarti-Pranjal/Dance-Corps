import React, { useEffect } from "react";
import Landing from "../Components/Reusable/Landing";
import ContactForm from "../Components/ContactForm";
import ContactUs from "../Components/ContactUs";
import Testimonial from "../Components/Testimonial";
import CompAbout from "../Components/CompTeam/CompAbout";

const hero =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/comp.png";
import Benefits from "../Components/CompTeam/Benefits";
import Coaches from "../Components/CompTeam/Coaches";
import DanceTeam from "../Components/CompTeam/DanceTeam";

const CompetativeTeamPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Landing
        img={hero}
        title="Join Our Competitive Dance Team "
        subTitle="Perform, Compete, and Excel!"
        btnText="Get Started Today"
      />
      <CompAbout />
      <Benefits />
      <Coaches />
      <DanceTeam />
      <Testimonial />
      <ContactForm />
      <ContactUs />
    </>
  );
};

export default CompetativeTeamPage;
