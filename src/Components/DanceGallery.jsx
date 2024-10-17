import React, { useState } from "react";
const galleryImg1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall1.png";
const galleryImg2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall2.png";
const galleryImg3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall3.png";
const galleryImg4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall4.png";
const galleryImg5 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall5.png";
const galleryImg6 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall6.png";
const galleryImg7 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall7.png";
const galleryImg8 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall8.png";

const gall1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall11.jpg";
const gall2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall12.jpg";
const gall3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall13.jpg";
const gall4 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall14.jpg";
const gall5 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall15.jpg";
const gall7 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall17.jpg";
const gall8 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/gall18.jpg";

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
            <div onClick={() => setSelectedImage(gall1)}>
              <img src={galleryImg1} alt="" />
            </div>
            <div onClick={() => setSelectedImage(gall2)}>
              <img src={galleryImg2} alt="" />
            </div>
            <div onClick={() => setSelectedImage(gall3)}>
              <img src={galleryImg3} alt="" />
            </div>
            <div onClick={() => setSelectedImage(gall4)}>
              <img src={galleryImg4} alt="" />
            </div>
            <div onClick={() => setSelectedImage(gall5)}>
              <img src={galleryImg5} alt="" />
            </div>
            <div onClick={() => setSelectedImage(galleryImg6)}>
              <img src={galleryImg6} alt="" />
            </div>
            <div onClick={() => setSelectedImage(gall7)}>
              <img src={galleryImg7} alt="" />
            </div>
            <div onClick={() => setSelectedImage(gall8)}>
              <img src={galleryImg8} alt="" />
            </div>
          </div>

          {/* Modal to display the image */}
          {selectedImage && (
            <div
              className="rounded-[3rem] items-center z-50 absolute top-0 left-0 flex justify-center w-full h-full bg-black bg-opacity-50 overflow-hidden"
              onClick={closeModal}
            >
              <div className="w-full h-full flex justify-center items-center relative">
                <img
                  src={selectedImage}
                  alt=""
                  className="w-[60vw] h-[60vh] object-contain rounded-3xl"
                />
                {/* Close button */}
                <button
                  className="absolute top-4 right-10 text-white text-2xl  bg-opacity-50"
                  onClick={closeModal}
                >
                  &#10005; {/* Close icon (X) */}
                </button>
              </div>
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
