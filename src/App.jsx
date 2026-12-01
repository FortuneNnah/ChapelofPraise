import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import AboutUs from "./Pages/About";
import ContactUs from "./Pages/Contact";
import Unit from "./Pages/Unit";
import Sermon from "./Pages/Sermon";
import Events from "./Pages/Events";
import PhotoGallery from "./Pages/PhotoGallery";
import FirstTimerPhotos from "./Pages/FirstTimerPhotos";
import Footer from "./Components/Footer";

function ScrollToTop() {
  const { key } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [key]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/units" element={<Unit />} />
        <Route path="/sermons" element={<Sermon />} />
        <Route path="/events" element={<Events />} />
        <Route path="/gallery" element={<PhotoGallery />} />
        <Route path="/first-timers" element={<FirstTimerPhotos />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;