import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Import real pages
import Home from "./pages/Home";
import About from "./pages/About";
import Technology from "./pages/Technology";
import TargetSector from "./pages/TargetSector";
import Capabilities from "./pages/Capabilities";
import Contact from "./pages/Contact";
import Career from "./pages/Career";
import MediaDownload from "./pages/MediaDownload";
import Legal from "./pages/Legal";
import SharkFinAntenna from "./products/SharkFinAntenna";
import Adas from "./products/ADAS";
import Wireless from "./products/Wireless";
import TPMSKeyless from "./products/TPMSKeyless";
import DroneSolution from "./products/DroneSolution";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
         <Route path="/technology" element={<Technology />} />
         <Route path="/capabilities" element={<Capabilities />} />
          <Route path="/contact" element={<Contact />} />
        <Route path="/target-sector" element={<TargetSector />} />
                  <Route path="/careers" element={<Career />} />
        <Route path="/mediadownloads" element={<MediaDownload />} />    
                         <Route path="/legal" element={<Legal />} />
                          <Route path="/sharkfin" element={<SharkFinAntenna />} />
                          <Route path="/adas" element={<Adas />} />
                          <Route path="/wireless" element={<Wireless />} />
                          <Route path="/tpmskeyless" element={<TPMSKeyless />} />
                          <Route path="/dronesolution" element={<DroneSolution />} />



      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
