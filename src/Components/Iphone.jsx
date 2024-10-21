import React, { useState } from "react";

const iphone =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/iphone.svg";

const Iphone = ({ video, instaImg }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative">
      {/* iPhone Image */}
      <img
        src={iphone}
        alt="iPhone"
        className="relative z-30  2xl:w-[18rem] lg:w-[17rem] max-w-[15rem]  pointer-events-none" // Disable pointer events on the iPhone image
      />

      {/* Inner Content (Image/Video) */}
      <div
        className="absolute inset-0 z-20 flex justify-center items-center transition-opacity"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {isHovered ? (
          <video
            src={video}
            poster={instaImg}
            autoPlay
            loop
            muted
            preload="auto" // Preload video to avoid delay
            className={`absolute inset-0 w-full h-[90%]  object-cover rounded-[2.8rem] z-30 pointer-events-auto transition-opacity transform ${
              isHovered ? "opacity-100" : "opacity-0"
            }`} // Use object-cover to ensure the video fills the area while maintaining aspect ratio
            onCanPlay={() => setIsHovered(true)} // Only show when video is ready
          />
        ) : (
          <img
            src={instaImg}
            alt="Instagram content"
            className="absolute inset-0  w-full h-[90%]  object-cover rounded-[2.8rem]  z-30 pointer-events-auto transition-opacity opacity-100 transform"
          />
        )}
      </div>
    </div>
  );
};

export default Iphone;
