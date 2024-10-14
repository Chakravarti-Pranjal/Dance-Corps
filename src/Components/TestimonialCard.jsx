import React from "react";

const stars =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/stars.png";

const TestimonialCard = ({ img, name, about }) => {
  return (
    <div className="flex flex-col text-center items-center mt-20  lg:w-1/2 mx-auto  w-full">
      <div className="w-40">
        <img src={img} alt="" />
      </div>
      <p className="mt-5">{name}</p>
      <div className="mt-1">
        <img src={stars} alt="" />
      </div>
      <p className="md:mt-10 mt-6 italic md:text-sm text-[13px]">{about}</p>
    </div>
  );
};

export default TestimonialCard;
