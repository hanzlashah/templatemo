import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import projectImage01 from "../Assets/projectImage01.jpg"
import projectImage02 from "../Assets/projectImage06.jpg"
import projectImage03 from "../Assets/projectImage03.jpg"
import projectImage04 from "../Assets/projectImage04.jpg"
import projectImage05 from "../Assets/projectImage05.jpg"
import projectImage06 from "../Assets/projectImage06.jpg"

const slides = [
  { id: 1, title: "Smart Ladies", category: "Website ", img: projectImage06 },
  { id: 2, title: "Ultimate HealthCare", category: "Video", img: projectImage04 },
  { id: 3, title: "Sweet Go Agency", category: "Marketing", img: projectImage01 },
  { id: 4, title: "Race bicycle", category: "Social Media", img: projectImage05 },
  { id: 5, title: "Modern Office", category: "Workplace", img: projectImage01 },
  // { id: 6, title: "Digital Future", category: "Innovation", img: projectImage01 },
]
function OtherFeatured() {
  return (
    <>
      <div className="w-full bg-[#e6f3fa] py-10 lg:px-0 xl:px-5 overflow-hidden" id="ourWork">
        <div className="py-20 ">  <motion.h2
          initial={{ y: -100, opacity: 0 }}   // Start above
          whileInView={{ y: 0, opacity: 1 }} // Slide down into place
          exit={{ y: 100, opacity: 0 }}       // When leaving, slide down
          transition={{ duration: 0.8, ease: "easeInOut" }}
          viewport={{ once: false, amount: 0.2 }} // Animate again when scrolling back
          className="text-[#212529] font-inter text-center md:text-left text-[24px] md:text-[32px] font-[500] w-full md:w-[70%] lg:w-[50%] xl:w-[32%] mx-auto  " >Please take a look through our <span className="text-[#f1c111] font-semibold">featured Digital Trends</span></motion.h2>
        </div>
        <div>
          <motion.div
            initial={{ y: -100, opacity: 0 }}   // Start above
            whileInView={{ y: 0, opacity: 1 }} // Slide down into place
            exit={{ y: 100, opacity: 0 }}       // When leaving, slide down
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: false, amount: 0.2 }} // Animate again when scrolling back
          >
            <Swiper
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              centeredSlides={true}
              loop={true}
              slidesPerView={"auto"} // 👈 auto width
              spaceBetween={30} // 👈 equal spacing
              modules={[Pagination, Autoplay]}
              className="mySwiper"
            >
              {slides.map((slide) => (
                <SwiperSlide
                  key={slide.id}
                  className="!w-full md:!w-[50%] " // 👈 base width of slides
                  initial={{ y: -100, opacity: 0 }}   // Start above
                  whileInView={{ y: 0, opacity: 1 }} // Slide down into place
                  exit={{ y: 100, opacity: 0 }}       // When leaving, slide down
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  viewport={{ once: false, amount: 0.2 }} // Animate again when scrolling back
                >
                  {({ isActive }) => (
                    <div


                      style={{
                        backgroundImage: `url(${slide.img})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center center",
                        backgroundRepeat: "no-repeat"
                      }}
                      className={`relative rounded-xl overflow-hidden  w-full h-[400px] shadow-lg                           transition-all duration-500 transform ${isActive
                          ? "scale-x-110 opacity-100 z-20" // active slide bigger
                          : "scale-x-90 opacity-70"
                        }`}
                    >

                      {/* Overlay Card */}
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%] bg-white p-5 rounded-xl shadow-md">
                        <p className=" text-[#909090] font-inter text-[11px] md:text-[12.8px] font-[500]">{slide.category}</p>
                        {/* text-[#212529] font-inter text-[32px] font-[500] */}
                        <h2 className="text-[#057A8B] font-inter text-[18px] md:text-[24px] font-[400]">{slide.title} </h2>
                        {/* <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-teal-600 text-white p-3 rounded-[50%] flex items-center justify-center w-[40px] h-[40px]">
                          ➜
                        </button> */}

                         <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-teal-600 text-white p-3 rounded-[50%] flex items-center justify-center w-[30px] h-[30px] md:w-[40px] md:h-[40px] text-[20px]">
                          ➜
                        </button>
                      </div>
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

        </div>
      </div>
    </>

  )
}

export default OtherFeatured
