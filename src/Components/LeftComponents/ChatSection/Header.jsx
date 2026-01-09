import { useEffect, useRef, useState } from "react";
import { CgMenuRightAlt } from "react-icons/cg";
import { IoMdSearch } from "react-icons/io";

const Header = () => {
  const [clicked, setClicked] = useState(false);

  const divRef = useRef(null);

  // Handle clicks outside the div
  useEffect(() => {
    function handleClickOutside(event) {
      if (divRef.current && !divRef.current.contains(event.target)) {
        setClicked(false); // reset state
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [divRef]);

  return (
    <header>
      <div className="py-[10px] px-[20px] flex justify-between items-center">
        <h1 className="text-[28px] text-[#1dab62] font-semibold capitalize">
          Browni chat
        </h1>
        <div className="icon">
          <CgMenuRightAlt className="text-[24px]" />
        </div>
      </div>
      <div className="w-full px-5">
        <div
          ref={divRef}
          onClick={() => setClicked(!clicked)}
          className={`flex justify-center px-3 rounded-3xl items-center bg-[#c2bdb826] border-4 
      border-transparent ${
        !clicked ? "hover:border-[#cdcdcd]" : ""
      } outline-none cursor-pointer
      ${clicked ? "border-green-600" : ""} transition-colors duration-300`}
        >
          <div>
            <IoMdSearch className="text-[20px] ml-1" />
          </div>
          <input
            type="text"
            className="w-full ml-3 px-3 py-2 bg-transparent outline-none"
            placeholder="Search Contact"
          />
        </div>
      </div>
    </header>
  );
};
export default Header;
