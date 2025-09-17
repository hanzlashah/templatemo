import { div } from 'framer-motion/client'
import React from 'react'
import interviewProcess from "../Assets/interviewProcess.jpg"
import personalwebsite from "../Assets/personalwebsite.png"
import maleAvatar from "../Assets/maleAvatar.png"
import { motion } from 'framer-motion'
 const items = [
    "Curabitur commodo a sapien non",
    "Sed facilisis convallis turpis",
    "Quisque placerat augue neque",
    "Nullam fringilla arcu a tortor",
  ];

function Projects() {

  return ( 
 <div>
       <motion.div className='h-[27em] pt-44 md:pt-52 pb-10' 
        initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
            >
      <h4 className='text-[#909090] text-[18px] font-inter  font-normal text-center '>Digital Marketing Agency</h4>
      <h1 className='text-[#15141a] text-[30px] md:text-[35px] lg:text-[40px] xl:text-[42px] font-inter  font-semibold text-center w-[95%] md:w-[100%] lg:w-[80%] xl:w-[60%] mx-auto'>127+ Duis sollicitudin urna id elit pulvinar placerat</h1>
    </motion.div>
    <motion.div className='interviewImage' 
    initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
            >
<img src={interviewProcess} alt="" className='w-full h-full' />
    </motion.div>
    <div className='pellentesque flex flex-col lg:flex-row py-10 lg:w-[90%]  xl:max-w-[1140px] mx-auto'>
        <motion.div className='image w-full lg:w-[50%]' 
        initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}>
            <img src={personalwebsite} alt="" className='w-[100%]' />
        </motion.div>
        <motion.div  
        initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}
        className='contact w-full px-5 md:px-20 lg:px-0 lg:w-[50%] flex flex-col justify-center xl:pr-36 '>
            <h2 className='text-[#212529] font-inter text-[25px] md:text-[32px] font-semibold'>Pellentesque pretium interdum</h2>
<p className='text-[#666262] font-inter text-[15px] md:text-[18px] font-normal'>Nunc sapien nulla, interdum at diam non, aliquam vestibulum leo. Fusce laoreet malesuada ante, consectetur consequat.
</p>
<div className="p-6">
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            {/* Yellow Triangle Icon */}
            <div className="w-0 h-0 mt-1 
              border-t-[8px] border-b-[8px] border-l-[12px] border-t-transparent border-b-transparent border-l-yellow-500">
            </div>
            {/* Text */}
            <span className="text-[#666262] font-inter text-[15px] md:text-[18px] font-normal">{item}</span>
          </li>
        ))}
      </ul>
    </div>

      </motion.div>
    </div>
    {/* width="560" height="315" */}
    <motion.div  className='youtubeVideo'
    initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }}>
        <iframe className='w-full h-[50em]'  src="https://www.youtube.com/embed/myVN26Vx4MU?si=Bs2dlzU2JZbARCPX" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
        </iframe></motion.div>
      
      <motion.div initial={{ y: -100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }} className= 'w-[95%] lg:w-[80%] xl:w-[70%] mx-auto py-10'>
        <h3 className='text-[#212529] text-[18px] lg:text-[22px] font-inter font-semibold'>Curabitur egestas mollis tellus sit amet porttitor. Sed leo nisl, posuere at molestie ac, suscipit auctor mauris. Etiam quis metus elementum, tempor risus vel.</h3>
     <div className='flex items-start pt-10'>
        <img src={maleAvatar} className='w-[90px] h-[90px] md:w-[100px] md:h-[100px]' alt="" />
        <p className='text-[#666262] text-[15px] pt-4 md:text-[18px] font-inter font-normal'> Angelo Sharp, Creative Director</p>
     </div>
      </motion.div>
 </div>
  )
}

export default Projects
