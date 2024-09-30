import React from "react";
import Hero from "../Components/Hero";
import About from "../Components/About";
import DancePrograms from "../Components/DancePrograms";
import RecreationalDance from "../Components/RecreationalDance";
import Team from "../Components/Team";
import Instructors from "../Components/Instructors";
import Testimonial from "../Components/Testimonial";
import InstagramSection from "../Components/InstagramSection";
import DanceGallery from "../Components/DanceGallery";
import ContactForm from "../Components/ContactForm";
import ContactUs from "../Components/ContactUs";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <DancePrograms />
      <RecreationalDance />
      <Team />
      <Instructors />
      <Testimonial />
      <InstagramSection />
      <DanceGallery />
      <ContactForm />
      <ContactUs />
    </>
  );
};

export default Home;
