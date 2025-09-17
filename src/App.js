import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home.jsx";
import Nav from "./Components/Nav.jsx";
import Footer from "./Components/Footer.jsx"
import Blog from "./Pages/Blog.jsx"
// import Blog from "./Pages/Blog1.jsx"
import Contact from "./Pages/Contact.jsx"
import { useEffect } from "react";
import {  useLocation } from "react-router-dom";
import Projects from "./Pages/Projects.jsx"
function App() {
   const location = useLocation();
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  return (
    <div>
      <Nav />
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/projects" element={<Projects />}/>
        </Routes>
      <Footer />
    </div>
  );
}

export default App;
