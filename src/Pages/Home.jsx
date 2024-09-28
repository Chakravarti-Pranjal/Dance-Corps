import React from "react";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import About from "../Components/About";
import DancePrograms from "../Components/DancePrograms";
import RecreationalDance from "../Components/RecreationalDance";
import Team from "../Components/Team";
import Instructors from "../Components/Instructors";
import Testimonial from "../Components/Testimonial";
import InstagramSection from "../Components/InstagramSection";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <DancePrograms />
      <RecreationalDance />
      <Team />
      <Instructors />
      <Testimonial />
      <InstagramSection />
    </>
  );
};

export default Home;
