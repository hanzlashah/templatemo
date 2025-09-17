import React from "react";
import OtherFeatured from "../HomeComponents/OtherFeatured.jsx";
import ClientTestimonials from "../HomeComponents/ClientTestimonials.jsx";
import HomeHero from "../HomeComponents/HomeHero.jsx";
import About from "../HomeComponents/About.jsx";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";  
function Home() {
  const location = useLocation();

  useEffect(() => {
    // Run when path or hash changes
    if (location.hash) {
      setTimeout(() => {
        const section = document.querySelector(location.hash);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }, 100); // small delay ensures DOM is loaded
    }
  }, [location]);


  return (
    <>
      <HomeHero />
      <About />
      <OtherFeatured />
      <ClientTestimonials />
    </>
  );
}

export default Home;
