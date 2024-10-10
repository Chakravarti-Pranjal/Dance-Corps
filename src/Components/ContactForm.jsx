import React from "react";
import { useForm } from "react-hook-form";

import contactIcon from "../../public/assets/imgs/contact.png";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://danceapi.surveypathshala.com/api/contact-us",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status === 200) {
        toast.success("You're scheduled successfully!");
      } else {
        toast.error("Error sending email");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error sending email");
    }
    reset();
  };

  return (
    <div className="w-full bg-[#F9F9F9] py-32" id="Contact">
      <div className="text-center mx-auto">
        <h2 className="text-4xl font-semibold mb-3">Get in touch</h2>
        <p className="text-[#667085] mx-4">
          Have questions or want to join a class? Fill out the form below,{" "}
          <br className="md:block hidden " /> and we’ll get back to you shortly.
          <div className="py-5 px-4 md:px-10 bg-white md:w-[30rem] w-full mx-auto mt-10 rounded-3xl flex flex-col items-center justify-center">
            <img src={contactIcon} alt="" className="text-center" />
            <p className="text-lg">Contact Form</p>

            <Toaster position="top-right" reverseOrder={false} />

            <form onSubmit={handleSubmit(onSubmit)} className="w-full">
              <div className="flex flex-col md:flex-row md:gap-3 gap-0 mt-9">
                <div className="flex flex-col w-full md:w-[48%] text-left mb-4 md:mb-0">
                  <label htmlFor="firstName" className="text-sm ml-2 mb-1">
                    First Name <sup className="text-red-500 text-sm">*</sup>
                  </label>
                  <input
                    type="text"
                    placeholder="First name"
                    className="py-3 pl-4 text-[#ADADAD] text-[12px] rounded-lg w-full border-[#E6E6E6] border"
                    {...register("firstName", { required: true })}
                  />
                  <p className="text-[10px] text-red-500 h-1 ml-2">
                    {errors.firstName && <span>This field is required</span>}
                  </p>
                </div>
                <div className="flex flex-col w-full md:w-[48%] text-left">
                  <label htmlFor="lname" className="text-sm ml-2 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Last name"
                    className="py-3 pl-4 text-[#ADADAD] text-[12px] rounded-lg w-full border-[#E6E6E6] border"
                    {...register("lastName", { required: false })}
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
                  className="py-3 pl-4 rounded-lg text-[12px] w-full border-[#E6E6E6] border"
                  {...register("Mob", { required: true })}
                />
                <p className="text-[10px] text-red-500 h-1 ml-2">
                  {errors.Mob && <span>This field is required</span>}
                </p>
              </div>

              <div className="flex flex-col text-left mt-6">
                <label htmlFor="email" className="text-sm ml-2 mb-1">
                  Email Address <sup className="text-red-500 text-sm">*</sup>
                </label>
                <input
                  type="email"
                  placeholder="deepakpatel@zamplia.com"
                  className="py-3 pl-4 rounded-lg text-[12px] w-full border-[#E6E6E6] border"
                  {...register("email", { required: true })}
                />
                <p className="text-[10px] text-red-500 h-1 ml-2">
                  {errors.Mob && <span>This field is required</span>}
                </p>
              </div>

              <div className="flex flex-col text-left mt-6">
                <label htmlFor="danceStyle" className="ml-2 text-sm mb-1">
                  Select Dance Style
                  <sup className="text-red-500 text-sm">*</sup>
                </label>
                <select
                  name="danceType"
                  id="danceType"
                  className="py-3 pl-4 rounded-lg text-[12px] w-full border-[#E6E6E6] border"
                  {...register("danceType", { required: true })}
                >
                  <option value="hiphop">Hip-Hop</option>
                  <option value="salsa">Salsa</option>
                  <option value="ballet">Ballet</option>
                  <option value="jazz">Jazz</option>
                  <option value="latin">Latin</option>
                </select>
              </div>

              <div className="flex flex-col text-left mt-6">
                <label htmlFor="message" className="ml-2 text-sm mb-1">
                  Message<sup className="text-red-500 text-sm">*</sup>
                </label>
                <textarea
                  placeholder="Please provide more details about your inquiry"
                  className="py-3 pl-4 pb-8 rounded-lg text-[12px] w-full border-[#E6E6E6] border resize-none outline-none"
                  {...register("message", { required: true })}
                />
              </div>

              <input
                type="submit"
                value="Submit"
                className="w-full p-3 px-10 bg-[#FFD233] text-black rounded-full my-5 hover:bg-yellow-500"
              />
            </form>
          </div>
        </p>
      </div>
    </div>
  );
};

export default ContactForm;
