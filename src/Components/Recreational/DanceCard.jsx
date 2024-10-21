import { useState } from "react";
import { FaStar } from "react-icons/fa";
import BookDanceClass from "../Reusable/BookDanceClass";

const DanceCard = ({ img, title, subtitle }) => {
  const [bookDanceClassOpen, setBookClassOpen] = useState(false);

  // handling the book class button
  const handleBookClass = () => {
    setBookClassOpen(true);
  };

  // Handling the book class pop
  const handleBookDanceClassPop = () => {
    setBookClassOpen(false);
  };

  return (
    <div className="border border-[#FFD233] rounded-3xl overflow-hidden  max-w-sm mx-auto">
      {/* Image container */}
      <div className="pb-2">
        <img
          src={img}
          alt="Ballet Class"
          className="w-full scale-105 rounded-3xl "
        />
      </div>

      {/* Content container */}
      <div className="p-4">
        {/* Title and Rating */}
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <span className="flex">
            <FaStar className="text-[#FFD233]" />
            <FaStar className="text-[#FFD233]" />
            <FaStar className="text-[#FFD233]" />
            <FaStar className="text-[#FFD233]" />
            <FaStar className="text-gray-300" />
          </span>
        </div>

        {/* Description */}
        <p className="text-[13px] text-gray-600 mb-4">{subtitle}</p>

        {/* Button */}
        <button
          className="bg-[#FFC700] text-white py-2 px-6 rounded-full mt-3"
          onClick={handleBookClass}
        >
          Book Class
        </button>
      </div>
      {bookDanceClassOpen && (
        <BookDanceClass onClose={handleBookDanceClassPop} img={img} />
      )}
    </div>
  );
};

export default DanceCard;
