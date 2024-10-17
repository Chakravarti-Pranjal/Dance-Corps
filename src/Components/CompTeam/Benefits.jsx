import React from "react";

const team1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/team1.png";
const check =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/check.png";

const Benefits = () => {
  return (
    <div
      className="w-full text-center  pb-20  overflow-x-hidden bg-[#F9F9F9] "
      name="recreational"
      id="recreational"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-24  justify-center    w-full  lg:w-[1250px] mx-auto text-left md:px-5 md:mt-20 md:flex-row">
        <div className="relative  group mx-10 md:mx-0  w-[80vw] md:order-1 order-2">
          <img src={team1} alt="recreatation image " />
        </div>
        <div className=" md:mx-0  mx-8 order-1 md:order-2">
          <h2 className="lg:text-5xl md:text-3xl text-[1.8rem] mb-4 font-bold lg:mb-6 md:mb-5 ">
            Benefits of Competitive <br className="md:hidden block" /> Dance:
          </h2>
          <div className="mt-12 text-lg">
            <div className="flex gap-8  my-7">
              <div>
                <img src={check} alt="" className="w-8" />
              </div>
              <p>
                <span className="font-semibold">
                  Professional-Level Training:{" "}
                </span>
                Enjoy dancing in a <br /> relaxed, no-pressure atmosphere
                focused on <br /> creativity and enjoyment.
              </p>
            </div>
            <div className="flex gap-8  my-7">
              <div>
                <img src={check} alt="" className="w-8" />
              </div>
              <p>
                <span className="font-semibold"> Teamwork & Camaraderie: </span>
                Classes are open to <br />
                beginners and experienced dancers of all ages.
              </p>
            </div>

            <div className="flex gap-8  my-7">
              <div>
                <img src={check} alt="" className="w-8" />
              </div>
              <p>
                <span className="font-semibold">
                  Performance Opportunities:{" "}
                </span>
                Try various dance styles <br /> like ballet, jazz, hip-hop, and
                contemporary to find <br /> your favorite.
              </p>
            </div>
            <div className="flex gap-8  my-7">
              <div>
                <img src={check} alt="" className="w-8" />
              </div>
              <p>
                <span className="font-semibold">
                  Build Confidence & Social Skills:{" "}
                </span>
                Boost self-esteem <br /> and make new friends in a supportive
                group setting.
              </p>
            </div>
            <div className="flex gap-8  my-7">
              <div>
                <img src={check} alt="" className="w-8" />
              </div>
              <p>
                <span className="font-semibold">Personal Growth: </span>
                Stay active and improve flexibility, <br /> strength, and
                coordination through enjoyable <br /> movement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
