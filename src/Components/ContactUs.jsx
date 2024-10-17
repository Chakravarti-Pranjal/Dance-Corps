import React from "react";

const phone =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/phone.png";
const email =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/mail.png";
const location =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/location.png";

const ContactUs = () => {
  return (
    <div className="w-full text-center py-28">
      <div className="mx-auto xl:w-[1200px]  ">
        <p className="text-[#D4A80B]">Contact us</p>
        <h2 className="md:text-3xl font-semibold mt-1 text-2xl">
          Studio Contact Information
        </h2>
        <p className="text-[#667085] mt-1 md:text-base md:mx-0 text-sm mx-5">
          If you'd like to reach out directly, here’s how you can contact us:
        </p>

        <div className="flex flex-col md:flex-row items-center justify-around lg:gap-48 gap-10 mt-20">
          <div className="text-center flex flex-col items-center ">
            <img src={phone} alt="" className="mb-3" />
            <h3 className="text-lg font-semibold">Phone</h3>
            <p className="my-2 text-sm">Mon-Fri from 8am to 5pm.</p>
            <p className="text-sm">+1 (555) 000-0000</p>
          </div>
          <div className="text-center flex flex-col items-center ">
            <img src={email} alt="" className="mb-3" />
            <h3 className="text-lg font-semibold">Email</h3>
            <p className="my-2 text-sm">Our friendly team is here to help.</p>
            <p className="text-sm">hi@untitledui.com</p>
          </div>
          <div className="text-center flex flex-col items-center ">
            <img src={location} alt="" className="mb-3" />
            <h3 className="text-lg font-semibold">Office</h3>
            <p className="my-2 text-sm">Come say hello at our office HQ.</p>
            <p className="text-sm">
              100 Smith Street <br />
              Collingwood VIC 3066 AU
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
