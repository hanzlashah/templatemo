import React from "react";
import { motion } from "framer-motion";
import workingGirl from "../Assets/workingGirl.png";

function HomeHero() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[100vh] flex items-center bg-[#00838f]  -z-50 overflow-hidden mt-20 md:mt-32 lg:mt-20 pb-96  lg:pb-96  pt-96 xl:pt-48">
        {/* White diagonal shape */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-white clip-diagonal"></div>

        <div className="container mx-auto flex flex-col lg:flex-row items-end justify-between relative z-10 w-full  lg:max-w-[1140px]">
          {/* Left content */}
          <div className="w-full text-center  lg:text-left lg:pl-5 xl:pl-0 lg:flex-1  text-white space-y-6">
            <h1 className="text-2xl md:text-5xl font-bold ">
              We are ready for your <br /> digital marketing
            </h1>

            <button className="bg-white text-[#00838f] px-6 py-3 rounded-full font-medium shadow-md hover:bg-gray-100 transition">
              Let us discuss together!
            </button>

            <div className="flex items-center justify-center lg:justify-start  space-x-2">
              <span className="text-lg">📞</span>
              <a href="tel:+990800704224" className="text-white text-lg">
                +99 080 070 4224
              </a>
            </div>
          </div>

          {/* Right illustration */}
          <motion.div
            className="relative w-full lg:w-auto  top-48 md:top-20 text-center lg:top-40 pb-0"
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <img
              src={workingGirl}
              alt="Digital Marketing"
              className="  md:px-0  w-[100%] h-[250px] md:w-[450px] mx-auto lg:mx-0 md:h-[450px] object-cover mb-10"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default HomeHero;
