import React, { useState } from "react";

import iphone from "../../public/assets/imgs/iphone.svg";

const Iphone = ({ video, instaImg }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative">
      {/* iPhone Image */}
      <img
        src={iphone}
        alt="iPhone"
        className="relative z-30 w-[90vw] max-w-[18rem] h-auto pointer-events-none" // Disable pointer events on the iPhone image
      />

      {/* Inner Content (Image/Video) */}
      <div
        className="absolute inset-0 z-20 flex justify-center items-center transition-opacity duration-500 ease-in-out"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {isHovered ? (
          <video
            src={video}
            autoPlay
            loop
            muted
            className="absolute top-0 h-[90%] w-[94%] rounded-tl-[2.8rem] rounded-tr-[2.8rem] z-30 pointer-events-auto transition-opacity duration-700 ease-in-out opacity-100 transform "
            onCanPlay={() => setIsHovered(true)}
          />
        ) : (
          <img
            src={instaImg}
            alt="Instagram content"
            className="absolute top-0 h-[96%] w-[96%] rounded-tl-[2.8rem] rounded-tr-[2.8rem] z-30 pointer-events-auto transition-opacity duration-700 ease-in-out opacity-100 transform "
          />
        )}
      </div>
    </div>
  );
};

export default Iphone;
