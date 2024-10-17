import React from "react";
const image =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/whyRec.png";
const icon =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/why.png";

const ChooseRec = () => {
  return (
    <div
      className="w-full text-center  overflow-x-hidden bg-[#F9F9F9] "
      id="team"
    >
      <div className="grid grid-flow-row md:grid-flow-col items-center justify-center lg:mt-32 mx-auto   w-full lg:w-[1250px] 2xl:w-[1400px]  text-left md:px-5  md:mt-20 md:flex-row">
        <div className="relative group md:order-1 order-2 p-10 md:mx-5">
          <img
            src={image}
            alt="recreation image"
            className="w-full h-auto max-w-[600px] mx-auto object-cover rounded-lg"
          />
        </div>

        <div className="flex flex-col items-center justify-center   md:mx-12 text-left md:px-5 md:gap-5 md:mt-20 md:flex-row md:order-2 order-1 mx-8 mt-24">
          <div className=" relative bottom-11">
            <h2 className="lg:text-5xl md:text-3xl font-bold lg:mb-16 md:mb-5 text-3xl mb-5 ">
              Why Choose <br /> Recreational Dance?
            </h2>

            <div className="leading-7">
              <div className="flex gap-5 md:items-center">
                <div>
                  <img src={icon} alt="" />
                </div>
                <div className="">
                  <span className="font-semibold pr-1">
                    Variety of Dance Styles:
                  </span>
                  Enjoy dancing in a relaxed, no-pressure <br /> atmosphere
                  focused on creativity and enjoyment.
                </div>
              </div>

              <div className="flex gap-5 md:items-center my-7">
                <div>
                  <img src={icon} alt="" />
                </div>
                <div>
                  <span className="font-semibold pr-1">
                    Perfect for All Ages & Skill Levels:
                  </span>
                  Classes are open to beginners <br /> and experienced dancers
                  of all ages.
                </div>
              </div>
              <div className="flex gap-5 md:items-center my-7">
                <div>
                  <img src={icon} alt="" />
                </div>
                <div>
                  <span className="font-semibold pr-1">
                    Build Confidence & Social Connections:
                  </span>
                  Try various dance styles <br /> like ballet, jazz, hip-hop,
                  and contemporary to find your favorite.
                </div>
              </div>
              <div className="flex gap-5 md:items-center my-7">
                <div>
                  <img src={icon} alt="" />
                </div>
                <div>
                  <span className="font-semibold pr-1">
                    Build Confidence & Social Skills:
                  </span>
                  Boost self-esteem and make <br /> new friends in a supportive
                  group setting.
                </div>
              </div>

              <div className="flex gap-5 md:items-center my-7">
                <div>
                  <img src={icon} alt="" />
                </div>
                <div>
                  <span className="font-semibold pr-1">Fitness & Fun:</span>
                  Stay active and improve flexibility, strength, and <br />{" "}
                  coordination through enjoyable movement.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseRec;
