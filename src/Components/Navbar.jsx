import React from "react";
import logo from "../../public/assets/imgs/logo.svg";
import { Link } from "react-scroll";

const Navbar = () => {
  return (
    <div className="w-full bg-black text-[#8D8B8B] z-50 sticky">
      <div className="py-1 flex items-center xl:w-[1400px] justify-between mx-auto md:px-3">
        <div className="2xl:px-0 lg:pl-20 2xl:w-32 lg:w-44 md:w-16">
          <img src={logo} alt="logo" />
        </div>

        <div className="flex cursor-pointer lg:gap-7 lg:text-base md:text-[13px] md:gap-3">
          <Link
            to=""
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="flex flex-col"
          >
            Home
            <span className="border-b-2 border-[#FFD233] px-8 relative top-2 right-3 hidden"></span>
          </Link>
          <Link
            to="studio"
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="flex flex-col"
          >
            Our Studio
            <span className="border-b-2 border-[#FFD233] px-12 relative top-2 right-3 hidden"></span>
          </Link>
          <Link
            to="recreational"
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="flex flex-col"
          >
            Recreational Dance
            <span className="border-b-2 border-[#FFD233] px-12 relative top-2 right-3 hidden"></span>
          </Link>
          <Link
            to="team"
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="flex flex-col"
          >
            Competitive Team
            <span className="border-b-2 border-[#FFD233] px-12 relative top-2 right-3 hidden"></span>
          </Link>
          <Link
            to="gallery"
            spy={true}
            smooth={true}
            offset={0}
            duration={500}
            className="flex flex-col"
          >
            Gallery
            <span className="border-b-2 border-[#FFD233] px-12 relative top-2 right-3 hidden"></span>
          </Link>
          <Link
            to=""
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="flex flex-col"
          >
            News/Events
            <span className="border-b-2 border-[#FFD233] px-12 relative top-2 right-3 hidden"></span>
          </Link>
          <Link
            to="Contact"
            spy={true}
            smooth={true}
            offset={80}
            duration={3000}
            className="flex flex-col"
          >
            Contact Us
            <span className="border-b-2 border-[#FFD233] px-12 relative top-2 right-3 hidden"></span>
          </Link>
        </div>

        <div></div>
      </div>
    </div>
  );
};

export default Navbar;
