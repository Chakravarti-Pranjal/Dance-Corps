import React, { useState, useEffect } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa"; // Import icons for dropdown
const icon =
  "https://storageaccountzampl852f.blob.core.windows.net/thedancestudio/assets/imgs/faq.svg";
import { faqs } from "./Faq";
const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [active, setActive] = useState(Object.keys(faqs)[0]);

  useEffect(() => {
    // Scroll to the top when the component is mounted
    window.scrollTo(0, 0);
  }, []);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  let questionIndex = 0; // Initialize question index

  return (
    <>
      <div className=" w-full text-center  mx-auto  my-20" id="faq" name="faq">
        <div className="lg:w-[1100px]  mx-auto pb-10 ">
          {/* faq question and answers */}
          <div className="bg-[#F8F8F8]  pb-20 md:rounded-[5.5rem]  shadow-slate-100 shadow-sm md:p-12 p-2 mt-2  lg:mx-auto md:mx-4 ">
            <div className="  py-10  ">
              <h2 className="md:text-6xl font-bold text-4xl">
                Frequently asked <br /> questions
              </h2>
              <p className="text-[#727171] pt-10  md:text-xl md:px-0 px-5">
                Answer common questions about the program
              </p>
            </div>
            {faqs.map((item, index) => {
              return (
                <div className="cursor-pointer bg-[#FFFFFF] mb-3 py-5 text-2xl p-2 rounded-3xl  h-auto transition-colors  text-left">
                  <div
                    className="flex items-center "
                    onClick={() => handleToggle(index)}
                  >
                    <span className=" flex-1 flex  items-center text-lg  ">
                      <div className="px-5 text-[#727171] ">
                        <img
                          src={icon}
                          className="bg-[#FFD2331A] md:p-2 p-1 rounded-xl "
                        />
                      </div>
                      {item.question}
                    </span>

                    <span className="ml-2   text-gray-400 p-1 rounded-full bg-[#117EAE0D] hover:text-[#117faeec] ">
                      {openIndex === index ? (
                        <FaChevronUp className=" bg-[#FFD2331A] md:p-2 md:w-10 md:h-10 " />
                      ) : (
                        <FaChevronDown className=" bg-[#FFD2331A] md:p-2 md:w-10 md:h-10 " />
                      )}
                    </span>
                  </div>
                  {openIndex === index && (
                    <p className="font-normal text-left mt-2  text-base  px-5 text-[#727171]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
