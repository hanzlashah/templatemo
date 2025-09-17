import React from 'react'
import blogHeaderImage from "../Assets/blogHeaderImage.jpg"
import blogSidebarImage from "../Assets/blogSidebarImage.jpg"
import blogSidebarImage01 from "../Assets/blogSidebarImage01.jpg"
import blogSidebarImage02 from "../Assets/blogSidebarImage02.jpg"
import newsletter from "../Assets/newsletter.png"
import { motion } from 'framer-motion'

function Blog() {
  return (
 <>
    <div className="w-full px-5 h-full pb-12 pt-10  md:h-[100%] md:py-48 md:pb-36 lg:h-[100vh] xl:h-[120vh] xl:py-48 xl:pb-96 lg:py-60 lg:pb-[55%] lg:max-w-[1140px] mx-auto ">
      <motion.h1  
                 initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
      className="h-16 text-[30px] md:text-[35px] lg:text-[42px] text-center text-[#15141A] font-inter font-semibold">
        Digital Trend Blog
      </motion.h1 >

      <div className="flex lg:gap-10 flex-col lg:flex-row xl:gap-14 pt-10 items-start">
        {/* Background Image Section */}
        <motion.div 
        initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
          style={{
           backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${blogHeaderImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius:'5px',
          }}
          className="h-64 w-full lg:w-1/2 flex items-center justify-center mb-5 lg:mb-0"
        >
          <p className="pl-4  md:pr-56 md:p-10 lg:p-4 lg:pr-16 text-white hover:text-[#f1c111] font-semibold font-inter text-[20px] md:text-[25px] ">
            The Key to Creative Work is Knowing When to Walk Away
          </p>
        </motion.div>

        {/* Right Side Section */}
        <motion.div className="md:w-1/2 flex flex-col gap-10 items-center justify-center " initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}>
     <div className='flex gap-3 md:gap-5'>
      <img src={blogSidebarImage} alt="" className='w-[30%] rounded-[5px]' />
      <div className='w-[70%]'>
        <h4 className='text-[18px]  text-[#dc3545] font-inter font-medium uppercase'>Design</h4>
        <p className='text-[15px] md:text-[18px] hover:text-[#f1c111]  text-[#404040] font-inter font-medium xl:pr-20'>Why Truly Accessible Design Benefits Everyone</p>
      </div>
     </div> 
       <div className='flex gap-3 md:gap-5'>
      <img src={blogSidebarImage01} alt="" className='w-[30%] rounded-[5px]' />
      <div className='w-[70%]'>
        <h4 className='text-[15px] md:text-[18px] text-[#28a745] font-inter font-medium uppercase'>lifestyle
</h4>
        <p className='text-[15px] md:text-[18px] hover:text-[#f1c111]  text-[#404040] font-inter font-medium xl:pr-20'>
          Be Humble About What You Know</p>
      </div>
     </div>

       <div className='flex gap-3 md:gap-5'>
      <img src={blogSidebarImage02} alt="" className='w-[30%] rounded-[5px]' />
      <div className='w-[70%]'>
        <h4 className='text-[18px]  text-[#007bff] font-inter font-medium'>Coding</h4>
        <p className='text-[18px] hover:text-[#f1c111]  text-[#404040] font-inter font-medium xl:pr-20'>
       The Mistakes I Made As a Coding Beginner</p>
      </div>
     </div>
        </motion.div>
      </div>
    </div>
    <div className='py-20 pt-10 px-5 lg:px-0 lg:max-w-[1140px] mx-auto  '>
      <div className='flex flex-col lg:flex-row '>
        <motion.div     initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
             className='w-full lg:w-[50%]' 
            >
  <img src={newsletter} alt="" className='w-full' />
            </motion.div>
      <motion.div className=' w-full lg:w-[50%] ' 
          initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
      >
        <h4 className='text-[#909090] text-[18px] font-inter font-normal'>Email Newsletter</h4>
        <h2 className='text-[25px] md:text-[30px] pr-0 lg:pr-16  text-[#212529] py-4'>Let’s stay up-to-date. We'll share you all good stuffs.</h2>
<form action="">
         <input 
  type="text"  placeholder='Please enter your email'
  className="bg-[#f0f8ff] w-full lg:w-[85%] h-10 mb-5 pl-3 border-none outline-none text-[18px] text-[#6c757d] font-inter font-normal" 
/><br/>
<small className='text-[#6c757d] text-[12.8px] font-inter font-semibold '>We'll NOT share your email address to anyone else.</small><br/>
<div className='py-5'>
  <label className='flex gap-2 items-start' >
  <input type="checkbox" name="" id=""className='mt-1' />
  <span className='text-[#212529] text-[16px] font-inter font-normal '>Please send me a monthly newsletter.</span>
</label>
</div>
  <button className='bg-[#f1c111] w-full lg:w-[85%] h-10 rounded-[50px] hover:text-[#212529] text-white text-[18px] font-inter font-normal '>Sign In</button>

</form>
      </motion.div>
      </div>
    </div>
 </>
  )
}

export default Blog
