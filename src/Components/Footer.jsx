import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaHome } from "react-icons/fa";
import { LuInstagram } from "react-icons/lu";
import { FaTwitter } from "react-icons/fa";
import { FaBehance } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";
import { motion } from "framer-motion";
function Footer() {
  return (
    <div className="bg-[#171819] overflow-hidden w-full">
      <div className="w-[100%] pl-3 md:pl-6 md:px-10 md:max-w-[100%] lg:max-w-[1140px] mx-auto py-20 ">
        <motion.div initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
        className="block md:flex  items-start justify-between lg:items-center">
          <div>
            <h1 className="font-inter text-[30px] md:text-[25px] lg:text-[42px] text-white font-semibold">
              We make creative <br />
              <span className="text-[#f1c111]">brands</span> only.
            </h1>
          </div>
          <div>
            <h4 className="text-[#909090] font-inter text-[18px] font-medium pb-8">
              Contact Info
            </h4>
            <div className="flex items-center pb-5 gap-2">
              <FaPhoneAlt className="text-[#f1c111] w-[18px] h-[18px]" />
              <p className="text-[#666262] font-inter text-[18px] font-normal hover:text-[#f1c111] cursor-pointer">
                {" "}
                +99 080 070 4224
              </p>
            </div>

            <div className="flex items-center gap-2">
              <MdEmail className="text-[#f1c111] w-[18px] h-[18px]" />
              <p className="text-[#666262] font-inter text-[18px] font-normal hover:text-[#f1c111] cursor-pointer">
                hello@company.com
              </p>
            </div>
          </div>

          <div className="w-auto md:w-[250px]">
            <h4 className="text-[#909090] font-inter text-[18px] font-medium pb-8">
Our Studio
            </h4>
            <div className="flex items-start pr-3 md:pr-0 md:justify-center pb-5 gap-2 ">
              <FaHome className="text-[#f1c111] w-[30px] h-[40px]" />
              <p className="text-[#666262] font-inter text-[18px] font-normal hover:text-[#f1c111] cursor-pointer">
                {" "}
Av. Lúcio Costa - Barra da Tijuca, Rio de Janeiro - RJ, Brazil              </p>
            </div>
          </div>
        </motion.div>
        <motion.div  initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
        className="flex-col md:flex-row md:pl-0 lg:pl-[20px] gap-5 md:gap-0 md:flex justify-between items-center pt-0 md:pt-10">
          <p className="text-[#968e8e] font-inter text-[18px] md:text-[15px] lg:text-[18px] font-normal ">
            Copyright © 2020 Your Company
            <br />
            <span className="hover:text-[#f1c111]  cursor-pointer">
              Design: TemplateMo
            </span>
          </p>
          <nav className="flex pt-4 md:pt-0 items-center justify-start md:justify-center gap-5 list-none text-[14px] font-inter  font-medium text-[#666262]  ">
            <li className=" hover:text-[#f1c111] cursor-pointer">Stories</li>
            <li className=" hover:text-[#f1c111] cursor-pointer">
              Work with us
            </li>
            <li className=" hover:text-[#f1c111] cursor-pointer">Privacy</li>
          </nav>

          <div className="flex gap-3 justify-start  md:justify-center  md:w-auto lg:w-[220px] pt-4 md:pt-0 ">
            <LuInstagram className="text-[#999898] w-[18px] h-[18px] hover:text-[#f1c111] cursor-pointer" />
            <FaTwitter className="text-[#999898] w-[18px] h-[18px] hover:text-[#f1c111] cursor-pointer" />
            <FaBehance className="text-[#999898] w-[18px] h-[18px] hover:text-[#f1c111] cursor-pointer" />
            <FaDribbble className="text-[#999898] w-[18px] h-[18px] hover:text-[#f1c111] cursor-pointer" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Footer;
