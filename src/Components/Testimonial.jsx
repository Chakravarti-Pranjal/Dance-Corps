import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

import TestimonialCard from "./TestimonialCard";
const testimonial1 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/testimonial1.png";
const testimonial2 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/testimonial1.png";
const testimonial3 =
  "https://storageaccountzampl852f.blob.core.windows.net/thadancestudio2/assets/imgs/testimonial3.png";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Testimonial = () => {
  return (
    <div className="w-full bg-black text-white text-center">
      <div className="py-24 pb-32">
        <h1 className="md:text-7xl font-bold text-3xl">
          What Our Students &{" "}
          <span className="block md:mt-2 mt-1"> Family Say </span>
        </h1>
        <p className="italic md:my-12 md:text-2xl text-sm px-10 my-8">
          Hear from Our Happy Students and Parents
        </p>

        <div className="w-9/12 mx-auto">
          <Carousel
            showArrows={true} // To show navigation arrows
            autoPlay={true} // Auto play slides
            infiniteLoop={true} // Infinite loop of slides
            showThumbs={false} // Hide thumbnails
            showStatus={false} // Hide status bar (slide numbers)
            showIndicators={false}
            interval={2000} // Set interval between slide transitions
            transitionTime={0}
            renderArrowPrev={(clickHandler, hasPrev) =>
              hasPrev && (
                <button
                  type="button"
                  onClick={clickHandler}
                  className="absolute left-2 top-2/3 transform -translate-y-1/2  text-white  z-10 md:block hidden"
                >
                  <IoIosArrowBack size={25} />
                </button>
              )
            }
            renderArrowNext={(clickHandler, hasNext) =>
              hasNext && (
                <button
                  type="button"
                  onClick={clickHandler}
                  className="absolute right-2 top-2/3 transform -translate-y-1/2  text-white  z-10 md:block hidden"
                >
                  <IoIosArrowForward size={25} />
                </button>
              )
            }
          >
            <TestimonialCard
              img={testimonial1}
              name="Sarah B., Ballet Student"
              about={` I’ve been attending classes at Sarah for three years, and it’s been an
        amazing journey!  The instructors are not only talented but also
        super supportive. I’ve gained so much  confidence and skill, and I
        look forward to every class!"`}
            />
            <TestimonialCard
              img={testimonial2}
              name="Mack, Classical Student"
              about={` I love the flexibility of the class schedule. As a beginner, I was nervous, but the instructors are super patient, and now I feel like a real dancer! Highly recommend this studio to everyone."`}
            />
            <TestimonialCard
              img={testimonial3}
              name="Nickey, Hip Hop Student"
              about='The community here is incredible! I’ve met amazing people and improved my dance skills faster than I expected. The variety of classes and supportive environment make this studio special."'
            />
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
