import React, { useState } from "react";
// import { FaChartLine } from "react-icons/fa";
import { PiChartLineUpLight } from "react-icons/pi";
import { IoMdClose } from "react-icons/io";
import { Routes, Route, Link } from "react-router-dom";

function Nav() {
  const [showDiv, setShowDiv] = useState(false);

  return (
    <>
      <div className="bg-[#0c8195] hidden md:block absolute z-50 w-full top-0 shadow-sm shadow-[#0d9cb6] right-0 ">
        <div className="bg-[#0c8195]  lg:pr-5 xl:pr-0 md:max-w-[90%] lg:max-w-[1140px] mx-auto py-10 ">
          <div className="flex items-center justify-between">
            <Link to="/">
              <div className="flex items-center justify-center gap-1 ">
                <PiChartLineUpLight className="md:w-[50px] lg:w-[80px] h-[50px] text-white" />
                <span className="font-inter md:text-[25px] lg:text-[32px] text-white font-semibold">
                  {" "}
                  Digital Trend{" "}
                </span>
              </div>
            </Link>

            {/* <div >
              studio
            </div> */}
            <div className="flex justify-between items-center gap-10">
              <nav className="flex  items-center justify-center gap-5 list-none text-[14px] font-inter  font-medium text-white  ">
                <a href="/#studio">
                  <li className=" hover:text-[#f1c111] cursor-pointer">
                    Studio
                  </li>
                </a>
                <a href="/#ourWork">
                  {" "}
                  <li className=" hover:text-[#f1c111] cursor-pointer">
                    Our Works
                  </li>
                </a>
                {/* <li className=' hover:text-[#f1c111] cursor-pointer'>Our Works</li> */}
                <Link to="/blog">
                  <li className=" hover:text-[#f1c111] cursor-pointer">Blog</li>
                </Link>
              </nav>

              <Link to="/contact">
                {" "}
                <button className="border-2 border-[#f1c111] hover:bg-[#f1c111] hover:text-white pt-[0.3em] pl-[1.5em] pb-[0.5em] pr-[1.5em] rounded-[100px] text-[#f1c111]  text-[14px] font-bold">
                  Contact
                </button>
              </Link>
            </div>
          </div>
        </div>
        <div>
          {/* <h2 className="font-sfpro text-2xl sm:text-3xl md:text-4xl text-[#1E1E1E] font-semibold text-center mt-4">
            Looking for a Fixed Price?
          </h2> */}
        </div>
      </div>
      <div className="bg-[#0c8195]  overflow-hidden md:hidden flex items-center justify-between px-3 py-5 absolute w-full top-0 right-0">
        <div className="flex items-center justify-between ">
          <PiChartLineUpLight className="w-[50px] h-[50px] text-white" />
          <span className="font-inter text-[18px]  text-white font-semibold">
            {" "}
            Digital Trend{" "}
          </span>
        </div>
        <IoMdClose
          onClick={() => {
            setShowDiv(!showDiv);
          }}
          className="font-inter text-[18px]  text-white font-semibold hover:cursor-pointer hover:text-[#f1c111]"
        />
      </div>

      {showDiv && (
        <div className="absolute overflow-hidden bg-[#0c8195] w-full top-20 right-0 flex flex-col items-center justify-center h-[90%] gap-10 ">
          <nav className="flex  items-center flex-col justify-center gap-10 list-none text-[14px] font-inter  font-medium text-white  ">
           <Link to="/">
              <div className="flex items-center justify-center gap-1 ">
                <PiChartLineUpLight className="text-[40px] text-white" />
                <span className="font-inter md:text-[25px] lg:text-[32px] text-white font-semibold">
                  {" "}
                  Digital Trend{" "}
                </span>
              </div>
            </Link>
            <a href="/#studio">
              <li className=" hover:text-[#f1c111] cursor-pointer">Studio</li>
            </a>
            <a href="/#ourWork">
              {" "}
              <li className=" hover:text-[#f1c111] cursor-pointer">
                Our Works
              </li>
            </a>

            <Link to="/blog">
              {" "}
              <li className=" hover:text-[#f1c111] cursor-pointer">Blog</li>
            </Link>
          </nav>
          <Link to="/contact">
            <button className="border-2 border-[#f1c111] hover:bg-[#f1c111] hover:text-white pt-[0.3em] pl-[1.5em] pb-[0.5em] pr-[1.5em] rounded-[100px] text-[#f1c111]  text-[14px] font-bold">
              Contact
            </button>
          </Link>
        </div>
      )}
    </>
  );
}

export default Nav;
