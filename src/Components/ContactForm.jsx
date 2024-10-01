import React from "react";
import contactIcon from "../../public/assets/imgs/contact.png";

const ContactForm = () => {
  return (
    <div className="w-full bg-[#F9F9F9] py-32" id="Contact">
      <div className="text-center mx-auto">
        <h2 className="text-4xl font-semibold mb-3">Get in touch</h2>
        <p className="text-[#667085] mx-4">
          Have questions or want to join a class? Fill out the form below,{" "}
          <br className="md:block hidden " /> and we’ll get back to you shortly.
          <div className="py-5 px-10  bg-white  md:w-[30rem] md:mx-auto mx-4  mt-10 rounded-3xl flex flex-col items-center justify-center">
            <img src={contactIcon} alt="" className="text-center" />
            <p className="text-lg">Contact Form</p>

            <div className="">
              <div className="flex  gap-3 mt-9">
                <div className="flex flex-col text-left ">
                  <label htmlFor="fname" className="text-sm ml-2 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="First name"
                    className="py-3 pl-4 text-[#ADADAD] text-[12px]  rounded-lg w-48 border-[#E6E6E6] border"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <label htmlFor="fname" className="text-sm ml-2 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Last name"
                    className="py-3 pl-4 text-[#ADADAD] text-[12px]  rounded-lg w-48 border-[#E6E6E6] border"
                  />
                </div>
              </div>

              <div className="flex flex-col text-left mt-6">
                <label htmlFor="mno" className="text-sm ml-2 mb-1">
                  Mobile No.<sup className="text-red-500 text-sm">*</sup>
                </label>
                <input
                  type="text"
                  placeholder="+1 8452 4144 222"
                  className="py-3 pl-4  rounded-lg text-[12px]  border-[#E6E6E6] border"
                />
              </div>

              <div className="flex flex-col text-left mt-6">
                <label htmlFor="mno" className="text-sm ml-2 mb-1">
                  Email Address (Opitonal)
                </label>
                <input
                  type="text"
                  placeholder="deepakpatel@zamplia.com"
                  className="py-3 pl-4  rounded-lg text-[12px]  border-[#E6E6E6] border"
                />
              </div>

              <div className="flex flex-col text-left mt-6">
                <label htmlFor="message" className="ml-2 text-sm mb-1">
                  Select Dance Style
                  <sup className="text-red-500 text-sm ">*</sup>
                </label>
                <select
                  name="dancType"
                  id="tye"
                  className="py-3 pl-4 rounded-lg text-[12px]  border-[#E6E6E6] border"
                >
                  <option value="salsa">salsa</option>
                  <option value="ballet">ballet</option>
                  <option value="jazz">jazz</option>
                  <option value="Hip-Hop">Hip-Hop</option>
                  <option value="Latin">Latin</option>
                </select>
              </div>

              <div className="flex flex-col text-left mt-6">
                <label htmlFor="message" className="ml-2 text-sm mb-1">
                  Message<sup className="text-red-500 text-sm ">*</sup>
                </label>
                <input
                  type="text"
                  placeholder="Please provide more details about your inquiry"
                  className="py-3 pl-4 pb-8  rounded-lg text-[12px]  border-[#E6E6E6] border"
                />
              </div>

              <button className="w-full p-3 px-10 bg-[#FFD233] text-black rounded-full my-5 hover:bg-yellow-500">
                Submit
              </button>
            </div>
          </div>
        </p>
      </div>
    </div>
  );
};

export default ContactForm;
