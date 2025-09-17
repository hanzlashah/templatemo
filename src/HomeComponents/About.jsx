import React from 'react'
import office from "../Assets/office.png";
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';

function About() {
  return (
    <div>
        {/* About Section */}
      <div id='studio' className="w-full px-5 md:px-10 lg:px-10 xl:px-0 xl:w-[40%] mx-auto pt-20">
        <div>
          <motion.h2
            className="text-[#212529] font-inter text-[27px] md:text-[40px] lg:text-[45px] xl:text-[32px] font-normal  pr-0 md:pr-20 lg:pr-96 xl:pr-40 mb-5"
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
          >
            the best{" "}
            <span className="text-[#f1c111] font-semibold">
              Digital Marketing agency
            </span>{" "}
            in Rio de Janeiro
          </motion.h2>

          <motion.p
            className="text-[#212529bb] font-inter text-[20px] lg:text-[25px] xl:text-[17px] font-normal mb-5"
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
          >
            Total 5 HTML pages are included in this template from TemplateMo
            website. Please check 2 blog pages, <Link to="/projects" className='hover:text-[#f1c111]'>project</Link> page, and contact page.
          </motion.p>
          

          <motion.p
            className="text-[#212529bb] font-inter text-[20px] lg:text-[25px] xl:text-[17px] font-normal mb-5"
            initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
          >
            You are allowed to use this template for commercial or
            non-commercial purpose. You are NOT allowed to redistribute the
            template ZIP file on template collection websites.
          </motion.p>
        </div>

        <motion.div
          initial={{ y: -100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <img
            src={office}
            alt="Office"
            className="w-[100%] lg:h-[400px] xl:h-[350px] object-auto"
          />
        </motion.div>
      </div>
    </div>
  )
}

export default About
