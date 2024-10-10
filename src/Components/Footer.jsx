import React from "react";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { Link } from "react-scroll";

const Footer = () => {
  return (
    <div className="w-full bg-black text-white py-12 md:py-24 leading-10">
      <div className="lg:mx-auto px-4 md:px-0 lg:w-[1300px] max-w-[1400px]   md:mx-8 grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-center">
        {/* Subscribe Section */}
        <div className=" p-6 order-4 lg:order-1 lg:w-96 ">
          <h3 className="text-xl font-semibold">Subscribe for More News</h3>
          <div className="bg-white text-black rounded-full flex border my-7 py-1 px-2 md:px-1 max-w-full md:max-w-md">
            <input
              type="email"
              placeholder="Email Address"
              className="rounded-tl-full rounded-bl-full px-3 py-1 w-full border-none outline-none"
            />
            <button className="bg-[#FFD233] px-5 py-1 rounded-full">
              Subscribe
            </button>
          </div>

          <div className="flex items-center gap-6 md:gap-8 text-4xl ml-4 lg:ml-0 mt-12 md:mt-24">
            <FaLinkedin className="hover:text-[#FFD233]" />
            <BsTwitterX className="text-3xl hover:text-[#FFD233]" />
            <FaFacebook className="hover:text-[#FFD233]" />
            <IoLogoInstagram className="text-5xl hover:text-[#FFD233]" />
          </div>
        </div>

        {/* Company Section */}
        <div className=" p-6 order-1 lg:order-2 lg:relative lg:left-32 lg:w-60 flex flex-col">
          <h3 className="text-xl md:text-2xl font-semibold">Company</h3>
          <Link
            to="home"
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="md:mt-5 cursor-pointer"
          >
            Home
          </Link>
          <Link
            to=""
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="cursor-pointer"
          >
            About Me
          </Link>
          <Link
            to="studio"
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="cursor-pointer"
          >
            Our Studio
          </Link>
          <Link
            to="recreational"
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="cursor-pointer"
          >
            Recreational Dance
          </Link>
          <Link
            to="team"
            spy={true}
            smooth={true}
            offset={50}
            duration={500}
            className="cursor-pointer"
          >
            Competitive Team
          </Link>
        </div>

        {/* Resources Section */}
        <div className=" p-6 order-2 lg:order-3   lg:relative lg:left-20 lg:w-40">
          <h3 className="text-xl md:text-2xl font-semibold">Resources</h3>
          <p className="md:mt-5">Blogs</p>
          <p>Events</p>
          <p>News</p>
        </div>

        {/* Contact Section */}
        <div className=" p-6 order-3 lg:order-4">
          <h3 className="text-xl md:text-2xl font-semibold">Contact</h3>
          <p className="md:mt-5">
            <span className="font-semibold">Address:</span> 123 Dance Ave, City,
            State
          </p>
          <p>
            <span className="font-semibold">Phone: </span>+1-123-456-7890
          </p>
          <p>
            <span className="font-semibold">Email: </span>
            contact@dancestudio.com
          </p>

          <button className="bg-[#FFD233] px-6 md:px-8 py-1 rounded-full text-black mt-4">
            Free Enquiry
          </button>
        </div>
      </div>
    </div>
  );
};

export default Footer;
