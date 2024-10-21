import { useEffect, useState, useRef } from "react";

const BookDanceClass = ({ onClose, img }) => {
  const popupRef = useRef(null);

  const [parentsName, setParentsName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [program, setProgram] = useState("");

  const isFormValid =
    parentsName && studentName && email && phone && age && program;

  const handleOutsideClick = (e) => {
    if (popupRef.current && !popupRef.current.contains(e.target)) {
      onClose(); // Close the popup if clicked outside
      document.body.classList.remove("no-scroll"); // Ensure scrolling is restored
    }
  };

  useEffect(() => {
    // Disable body scroll when the popup opens
    document.body.classList.add("no-scroll");

    // Cleanup: Remove no-scroll when component unmounts
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, []);

  return (
    <div
      className="w-full fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-20"
      onClick={handleOutsideClick}
    >
      <div
        className="w-10/12 lg:w-[40%] no-scrollbar mx-auto bg-white h-screen overflow-y-scroll rounded-3xl shadow-lg"
        ref={popupRef}
      >
        <div className="w-full md:h-[14.625rem] overflow-hidden">
          <img
            className="w-full object-cover scale-105"
            src={img}
            alt="Dance Image"
          />
        </div>

        <div className="pt-4 pb-3">
          <h2 className="text-2xl font-bold mb-1 text-center">
            Book Your Free Dance Experience
          </h2>
          <p className="text-center text-sm mb-4 text-[#707070] px-5">
            Book a free dance class to see if we’re a good fit{" "}
            <br className="md:block hidden" />
            before you commit.
          </p>
        </div>

        <div className="w-full">
          <form>
            <div className="grid md:grid-cols-2 grid-cols-1 md:mx-12 mx-3 gap-3">
              <div className="mb-4">
                <label
                  className="block text-gray-700 mb-2 text-[14px]"
                  htmlFor="parentsName"
                >
                  Parents Name
                </label>
                <input
                  type="text"
                  id="parentsName"
                  className="w-full border rounded-xl p-3 bg-[#FAFAFA] text-sm"
                  placeholder="Jonathan"
                  value={parentsName}
                  onChange={(e) => setParentsName(e.target.value)}
                />
              </div>
              <div className="mb-4">
                <label
                  className="block text-gray-700 mb-2 text-[14px]"
                  htmlFor="studentName"
                >
                  Student Name
                </label>
                <input
                  type="text"
                  id="studentName"
                  className="w-full border rounded-xl p-3 bg-[#FAFAFA] text-sm"
                  placeholder="Scofield"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 text-[14px]" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full border rounded-xl p-3 bg-[#FAFAFA] text-sm"
                  placeholder="scofield76@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2 text-[14px]" htmlFor="phone">
                  Phone
                </label>
                <input
                  type="text"
                  id="phone"
                  className="w-full border rounded-xl p-3 bg-[#FAFAFA]"
                  placeholder="+1 5885 412 3645"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 text-[14px]" htmlFor="age">
                  Select Age
                </label>
                <select
                  id="age"
                  className="w-full border rounded-xl p-3 bg-[#FAFAFA] text-sm"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                >
                  <option>15-20</option>
                  <option>21-30</option>
                  <option>31-40</option>
                </select>
              </div>
              <div>
                <label className="block mb-2 text-[14px]" htmlFor="program">
                  Select Dance Program
                </label>
                <select
                  id="program"
                  className="w-full border rounded-xl p-3 bg-[#FAFAFA]"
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
            <div className="grid grid-cols-1 mx-10 my-10">
              <button
                type="submit"
                className={`py-3 px-6 rounded-full ${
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
