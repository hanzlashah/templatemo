import React from 'react'

import { RiDoubleQuotesL } from "react-icons/ri";
import femaleAvatar from "../Assets/femaleAvatar.png"
import { motion } from "framer-motion";
function ClientTestimonials() {
  return (
  
       <section className=" mx-auto py-28 lg:max-w-[1140px]">
      <div className='flex lg:flex-row flex-col align-middle'>
        <motion.div className="image w-full lg:w-[50%] " 
                    initial={{ y: -100, opacity: 0 }}   // Start above
            whileInView={{ y: 0, opacity: 1 }} // Slide down into place
            exit={{ y: 100, opacity: 0 }}       // When leaving, slide down
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }} // Animate again when scrolling back
            >
            <img src={femaleAvatar} alt="" srcset="" className='w-[100%]'/>
        </motion.div>
        <motion.div className="content w-full lg:w-[50%]  pt-20  pl-10" 
         initial={{ y: -100, opacity: 0 }}   // Start above
            whileInView={{ y: 0, opacity: 1 }} // Slide down into place
            exit={{ y: 100, opacity: 0 }}       // When leaving, slide down
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }} // Animate again when scrolling back
        >
            <h4 className='font-inter text-gray-400 text-[25px] font-normal '>Client Testimonials</h4>
            <div className='py-8'>
                 < RiDoubleQuotesL className='text-gray-100 w-20  h-20 md:w-32  md:h-32 -mb-28'/>
                <p className='font-inter text-[30px] font-normal'>Lorem ipsum Sed eiusmod esse aliqua sed incididunt aliqua incididunt mollit id et sit proident dolor nulla sed commodo.</p>
            </div>
            <p className='flex gap-3 items-center'><span className='font-inter text-[#F1C111] text-[18px] font-medium'>Mary Zoe</span> 
            <span className='font-inter text-[#666262] text-[14px] font-normal'>/</span> 
            <span className='font-inter text-[#666262] text-[14px] font-normal'>Digital Agency (CEO)</span></p>
        </motion.div>
      </div>
    </section>
  );
}



export default ClientTestimonials
