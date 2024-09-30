import React from "react";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";

const Footer = () => {
  return (
    <div className="w-full bg-black text-white py-24 leading-10">
      <div className="mx-auto w-[1200px] flex  gap-20  border-white justify-center">
        <div>
          <h3 className="text-xl font-semibold">Subscribe for More News</h3>
          <div className="bg-white rounded-full flex border my-7 ">
            <input
              type="email"
              placeholder="Email Address"
              className="rounded-tl-full rounded-bl-full px-3"
            />
            <button className="bg-[#FFD233] px-6 py-2 rounded-full">
              Subscribe
            </button>
          </div>
          <div className=" flex gap-8 text-4xl mt-24">
            <FaLinkedin />
            <BsTwitterX />
            <FaFacebook />
            <IoLogoInstagram />
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Company</h3>
          <p className="mt-5">Home</p>
          <p>About Me</p>
          <p>Services</p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Resources</h3>
          <p className="mt-5">Blogs</p>
          <p>Events</p>
          <p>Books</p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">Contact</h3>
          <p className="mt-5">Greyson Lane 6212-648 Palarni.</p>
          <p>(610) 945-7986</p>
          <p>hello@thedancecorps.co</p>

          <button className="bg-[#FFD233] px-8 py-1 rounded-full text-black mt-4">
            Free Enquiry
          </button>
        </div>
      </div>
    </div>
  );
};

export default Footer;
