import { useEffect, useState, useRef } from "react";

const BookDanceClass = ({ onClose, img }) => {
  const popupRef = useRef(null);

  const [parentsName, setParentsName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [program, setProgram] = useState("");

  // Check if all fields are filled
  const isFormValid =
    parentsName && studentName && email && phone && age && program;

  const handleOutsideClick = (e) => {
    if (popupRef.current && !popupRef.current.contains(e.target)) {
      onClose(); // Close the popup if clicked outside
    }
  };

  useEffect(() => {
    // Add 'no-scroll' class to body when the popup is open
    document.body.classList.add("no-scroll");

    // Cleanup function to remove 'no-scroll' when the component unmounts (popup closes)
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, []);

  return (
    <div
      className=" w-full fixed inset-0 z-50 items-center justify-center   mt-2"
      onClick={handleOutsideClick}
    >
      <div
        className="w-10/12 lg:w-[35%] mx-auto bg-white h-screen overflow-y-scroll no-scrollbar rounded-3xl my-18 shadow"
        ref={popupRef}
      >
        <div className="w-full md:h-[19.625rem] overflow-hidden">
          <img
            className="w-full md:h-full object-cover scale-105"
            src={img}
            alt="Dance Image"
          />
        </div>

        {/* Book class form  */}
        <div className="pt-8 pb-3">
          <h2 className="text-2xl font-bold mb-4 text-center ">
            Book Your Free Dance Experience
          </h2>
          <p className="text-center  mb-6 text-[#707070] md:px-0 px-5">
            Book a free dance class to see if we’re a good fit{" "}
            <br className="md:block hidden " /> before you commit.
          </p>
        </div>

        {/* form  */}
        <div className="w-full  items-center ">
          <form>
            <div className="grid md:grid-cols-2 grid-cols-1 md:mx-12 mx-3 gap-4">
              <div className="mb-4">
                <label
                  className="block text-gray-700 mb-2"
                  htmlFor="parentsName"
                >
                  Parents Name
                </label>
                <input
                  type="text"
                  id="parentsName"
                  className="w-full border rounded-xl p-4 bg-[#FAFAFA] text-sm"
                  placeholder="Jonathan"
                  value={parentsName}
                  onChange={(e) => setParentsName(e.target.value)}
                />
              </div>
              {/* Student Name */}
              <div className="mb-4">
                <label
                  className="block text-gray-700 mb-2"
                  htmlFor="studentName"
                >
                  Student Name
                </label>
                <input
                  type="text"
                  id="studentName"
                  className="w-full border rounded-xl p-4 bg-[#FAFAFA] text-sm"
                  placeholder="Scofield"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </div>
              {/* Email Field */}
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full border rounded-xl p-4 bg-[#FAFAFA] text-sm"
                  placeholder="scofield76@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2" htmlFor="phone">
                  Phone
                </label>
                <input
                  type="text"
                  id="phone"
                  className="w-full border rounded-xl p-4 bg-[#FAFAFA]"
                  placeholder="+1 5885 412 3645"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              {/* Select age fields */}
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="age">
                  Select Age
                </label>
                <select
                  id="age"
                  className="w-full border rounded-xl p-4 bg-[#FAFAFA] text-sm"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                >
                  <option>15-20</option>
                  <option>21-30</option>
                  <option>31-40</option>
                </select>
              </div>
              {/* select dance program for booking fields */}
              <div>
                <label className="block mb-2 " htmlFor="program">
                  Select Dance Program
                </label>
                <select
                  id="program"
                  className="w-full border rounded-xl p-[14px] bg-[#FAFAFA]"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                >
                  <option>Salsa</option>
                  <option>Ballet</option>
                  <option>Hip Hop</option>
                  <option>Jazz</option>
                  <option>Swing</option>
                  <option>Ballroom</option>
                  <option>Zumba</option>
                  <option>Free Style</option>
                </select>
              </div>
            </div>
            {/* Book Now Button */}
            <div className=" grid grid-cols-1 mx-10 my-10">
              <button
                type="submit"
                className={`py-5 px-6 rounded-full text-center ${
                  isFormValid
                    ? "bg-[#FFC700] text-white cursor-pointer"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
                disabled={!isFormValid}
              >
                Book now
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookDanceClass;
