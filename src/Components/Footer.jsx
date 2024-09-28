import React from "react";

const Footer = () => {
  return (
    <div className="w-full bg-black text-white py-24">
      <div className="mx-auto w-7/12  grid lg:grid-cols-4">
        <div>
          <p>Input</p>
        </div>
        <div>
          <h3 className="text-2xl">Company</h3>
          <p>Home</p>
          <p>About</p>
          <p>Services</p>
        </div>
        <div>
          <h3 className="text-2xl">Resources</h3>
          <p>Blogs</p>
          <p>Events</p>
          <p>Books</p>
        </div>
        <div>
          <h3 className="text-2xl">Contact</h3>
        </div>
      </div>
    </div>
  );
};

export default Footer;
