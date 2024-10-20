import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-scroll";
import { CgMenuRound } from "react-icons/cg";
import { NavLink } from "react-router-dom";

const logo =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/logo.svg";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null); // Reference for the menu div

  // Close the menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuRef]);

  return (
    <div className="w-full bg-black text-[#8D8B8B] sticky z-50   ">
      <div className="py-1 px-8 flex items-center xl:w-[1400px] justify-between mx-auto md:px-3">
        {/* Logo */}
        <div className="2xl:px-0 lg:pl-20 2xl:w-32 lg:w-40 md:w-20 w-16">
          <NavLink to="/">
            {" "}
            <img src={logo} alt="logo" />
          </NavLink>
        </div>

        {/* Desktop Links */}
        <div className="cursor-pointer lg:gap-7 lg:text-base md:text-[13px] md:gap-3 hidden md:flex ">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col hover:text-[#FFD233] ${
                isActive ? "border-b-2 border-[#FFD233] text-[#FFD233]" : ""
              }`
            }
          >
            Home
          </NavLink>
          <Link
            to="studio"
            spy={true}
            smooth={true}
            offset={0}
            duration={500}
            className="flex flex-col hover:text-[#FFD233]"
          >
            Our Studio
          </Link>
          <Link
            to="recreational"
            spy={true}
            smooth={true}
            offset={0}
            duration={500}
            className="flex flex-col hover:text-[#FFD233]"
          >
            Recreational Dance
          </Link>
          <Link
            to="team"
            spy={true}
            smooth={true}
            offset={0}
            duration={500}
            className="flex flex-col hover:text-[#FFD233]"
          >
            Competitive Team
          </Link>
          <Link
            to="gallery"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="flex flex-col hover:text-[#FFD233]"
          >
            Gallery
          </Link>
          <Link
            to="news"
            spy={true}
            smooth={true}
            offset={0}
            duration={500}
            className="flex flex-col hover:text-[#FFD233]"
          >
            News/Events
          </Link>
          <Link
            to="Contact"
            spy={true}
            smooth={true}
            offset={0}
            duration={1000}
            className="flex flex-col hover:text-[#FFD233]"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className="relative z-50">
          <CgMenuRound
            className="md:hidden text-5xl text-[#454545] cursor-pointer"
            onClick={() => setOpen(!open)} // Toggle mobile menu
          />

          {/* Mobile Menu */}
          {open && (
            <div
              ref={menuRef} // Reference for click outside detection
              className="absolute bg-black text-white shadow px-5 py-8 leading-[3.5rem] top-16 -right-8 w-52 md:hidden shadow-gray-50 rounded-bl-3xl"
            >
              <Link
                to="home"
                spy={true}
                smooth={true}
                offset={-1000}
                duration={500}
                className="flex flex-col hover:text-[#FFD233]"
                onClick={() => setOpen(false)} // Close menu when navlink is clicked
              >
                Home
              </Link>
              <Link
                to="studio"
                spy={true}
                smooth={true}
                offset={-50}
                duration={500}
                className="flex flex-col hover:text-[#FFD233]"
                onClick={() => setOpen(false)} // Close menu when navlink is clicked
              >
                Our Studio
              </Link>
              <Link
                to="recreational"
                spy={true}
                smooth={true}
                offset={0}
                duration={500}
                className="flex flex-col hover:text-[#FFD233]"
                onClick={() => setOpen(false)} // Close menu when navlink is clicked
              >
                Recreational Dance
              </Link>
              <Link
                to="team"
                spy={true}
                smooth={true}
                offset={0}
                duration={500}
                className="flex flex-col hover:text-[#FFD233]"
                onClick={() => setOpen(false)} // Close menu when navlink is clicked
              >
                Competitive Team
              </Link>
              <Link
                to="gallery"
                spy={true}
                smooth={true}
                offset={0}
                duration={500}
                className="flex flex-col hover:text-[#FFD233]"
                onClick={() => setOpen(false)} // Close menu when navlink is clicked
              >
                Gallery
              </Link>
              <Link
                to="news"
                spy={true}
                smooth={true}
                offset={0}
                duration={500}
                className="flex flex-col hover:text-[#FFD233]"
                onClick={() => setOpen(false)} // Close menu when navlink is clicked
              >
                News/Events
              </Link>
              <Link
                to="Contact"
                spy={true}
                smooth={true}
                offset={80}
                duration={3000}
                className="flex flex-col hover:text-[#FFD233]"
                onClick={() => setOpen(false)} // Close menu when navlink is clicked
              >
                Contact Us
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
