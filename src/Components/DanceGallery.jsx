import React, { useState } from "react";
import galleryImg1 from "../../public/assets/imgs/gall1.svg";
import galleryImg2 from "../../public/assets/imgs/gall2.svg";
import galleryImg3 from "../../public/assets/imgs/gall3.svg";
import galleryImg4 from "../../public/assets/imgs/gall4.svg";
import galleryImg5 from "../../public/assets/imgs/gall5.svg";
import galleryImg6 from "../../public/assets/imgs/gall6.svg";
import galleryImg7 from "../../public/assets/imgs/gall7.svg";
import galleryImg8 from "../../public/assets/imgs/gall8.svg";

const DanceGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="w-full pb-40 pt-10" id="gallery">
      <div className="text-center">
        <h1 className="md:text-6xl font-bold mb text-5xl">Dance Gallery</h1>
        <p className="italic mt-5 md:text-base md:px-0 text-sm px-12">
          {" "}
          Stay inspired with daily posts featuring dancers, studio events, and{" "}
          <br className="md:block hidden" /> sneak peeks of upcoming
          performances.
        </p>
        <div className="mx-auto  xl:w-[70vw]  md:mt-20 mt-10 cursor-pointer relative">
          <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 mx-4 gap-5">
            <div onClick={() => setSelectedImage(galleryImg1)}>
              <img src={galleryImg1} alt="" />
            </div>
            <div onClick={() => setSelectedImage(galleryImg2)}>
              <img src={galleryImg2} alt="" />
            </div>
            <div onClick={() => setSelectedImage(galleryImg3)}>
              <img src={galleryImg3} alt="" />
            </div>
            <div onClick={() => setSelectedImage(galleryImg4)}>
              <img src={galleryImg4} alt="" />
            </div>
            <div onClick={() => setSelectedImage(galleryImg5)}>
              <img src={galleryImg5} alt="" />
            </div>
            <div onClick={() => setSelectedImage(galleryImg6)}>
              <img src={galleryImg6} alt="" />
            </div>
            <div onClick={() => setSelectedImage(galleryImg7)}>
              <img src={galleryImg7} alt="" />
            </div>
            <div onClick={() => setSelectedImage(galleryImg8)}>
              <img src={galleryImg8} alt="" />
            </div>
          </div>

          {/* Modal to display the image */}
          {selectedImage && (
            <div
              className="bg-black bg-opacity-50 rounded-[3rem] items-center z-50 absolute top-0 left-0  flex justify-center  w-full h-full"
              onClick={closeModal}
            >
              <div>
                <img
                  src={selectedImage}
                  alt=""
                  className="min-w-[34vw] min-h-[34vh] object-contain"
                />
              </div>
              {/* Close button */}
              <button
                className="absolute 2xl:top-4 2xl:right-[22.5rem] xl:top-2 xl:right-[15rem] text-white text-2xl  rounded-full p-2"
                onClick={closeModal}
              >
                &#10005; {/* Close icon (X) */}
              </button>
            </div>
          )}
        </div>
      </div>
      <button className="rounded-full italic  absolute right-64  border-[#FFD233] border  md:px-8 md:py-4 py-2 px-4  text-yellow-400 hover:bg-yellow-400 hover:text-black  lg:mt-12 lg:text-xl md:mt-8 mt-8">
        See More
      </button>
    </div>
  );
};

export default DanceGallery;
