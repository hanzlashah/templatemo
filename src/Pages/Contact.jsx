import { div } from 'framer-motion/client'
import React from 'react'
import { motion } from 'framer-motion'

function Contact() {
  return (
    <div>
      <motion.div  initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
       className=' h-[420px] pt-[25vh] md:h-[90%] md:pb-14 md:pt-[35vh] lg:h-[110%] lg:pb-14 xl:pb-0 xl:h-[85vh] lg:pt-48 xl:pt-56 lg:w-[50%] xl:w-[40%] mx-auto'>
      <h1 className='text-[#15141a] text-[28px] md:text-[42px] font-inter text-center font-semibold pb-5'>Hey there, Let's <span className='text-[#f1c111]'>talk</span> about <span className='text-[#f1c111]'>creative</span> projects</h1>
      <p className='text-[#666262] text-[25px] md:text-[18px] font-inter font-normal text-center pb-5'>or email us at <span className='hover:text-[#f1c111]'>hello@company.com</span> </p>
      <p className='text-[#666262] text-[15px] md:text-[18px] font-inter font-normal text-center'>Please follow our contact page to <span className='text-[#f1c111] font-medium'>setup</span>  the contact form.</p>
    </motion.div>
    <div className='w-full px-5 lg:px-0 lg:w-[55%] pb-12 mx-auto text-center'>
      <form action="">
        <div className='md:flex gap-5'>
          <input 
  type="text"  placeholder='Please enter your email'
  className="bg-[#f0f8ff] w-full lg:w-[100%] h-10 mb-5 pl-3 border-none outline-none text-[18px] text-[#6c757d] font-inter font-normal" 
/>
<input 
  type="text"  placeholder='Please enter your email'
  className="bg-[#f0f8ff] w-full lg:w-[100%] h-10 mb-5 pl-3 border-none outline-none text-[18px] text-[#6c757d] font-inter font-normal" 
/>
        </div>
        <div>
  <textarea
  placeholder="Please enter your email"
  className="bg-[#f0f8ff] w-full lg:w-[100%] h-44 lg:h-40 mb-5 pl-3 pt-2 border-none outline-none text-[18px] text-[#6c757d] font-inter font-normal resize-none"
/>

        </div>
          <button className='bg-[#057a8d] w-full md:w-[35%] h-12  rounded-[50px] hover:text-[#212529] text-white text-[18px] font-inter font-normal '>Send Message</button>

      </form>
    </div>

        <motion.div 
        initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
        className="w-full pt-10 h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-md">
      <iframe
        title="Google Map"
        src="
        https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.1498583860163!2d67.00113661484417!3d24.86073408406159!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e4bb5db2711%3A0x9c205b5b61896f8f!2sKarachi%20Pakistan!5e0!3m2!1sen!2s!4v1673025888889!5m2!1sen!2s"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </motion.div>
    </div>
  )
}

export default Contact
