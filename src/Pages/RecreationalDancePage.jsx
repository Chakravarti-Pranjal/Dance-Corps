import React, { useEffect } from "react";
import ContactUs from "../Components/ContactUs";
import Landing from "../Components/Reusable/Landing";

import hero from "../../public/assets/imgs/recreHero.svg";
import RecreationalDance from "../Components/RecreationalDance";
import Faq from "../Components/Reusable/Faq.jsx";
import AboutRecDance from "../Components/Recreational/AboutRecDance.jsx";
import ChooseRec from "../Components/Recreational/ChooseRec.jsx";
import ExpectRec from "../Components/Recreational/ExpectRec.jsx";
import ContactForm from "../Components/ContactForm.jsx";
import DanceStyle from "../Components/Recreational/DanceStyle.jsx";

const RecreationalDancePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Landing
        img={hero}
        title="Experience the Joy of Dance "
        subTitle="Dance for Fun, Fitness, and Friends!"
        btnText="Join the Fun Today"
      />
      <AboutRecDance />
      <ChooseRec />
      <ExpectRec />
      <DanceStyle />
      <Faq />
      <ContactForm />
      <ContactUs />
    </>
  );
};

export default RecreationalDancePage;
