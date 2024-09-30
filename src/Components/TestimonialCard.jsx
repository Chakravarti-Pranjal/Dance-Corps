import React from "react";
import stars from "../../public/assets/imgs/stars.png";

const TestimonialCard = ({ img, name, about }) => {
  return (
    <div className="flex flex-col text-center items-center mt-20  lg:w-1/2 mx-auto">
      <div className="w-40">
        <img src={img} alt="" />
      </div>
      <p className="mt-5">{name}</p>
      <div className="mt-1">
        <img src={stars} alt="" />
      </div>
      <p className="mt-10 italic ">{about}</p>
    </div>
  );
};

export default TestimonialCard;
