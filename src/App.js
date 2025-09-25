import { useEffect } from "react";
import { initGA, trackPageView } from "./middleware/Analytics.js";

import './App.css';

import Home from './screen/home/Home';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";


import { HelmetProvider } from "react-helmet-async";

// This component lives inside BrowserRouter
function AnalyticsListener() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location]);

  return null;
}

function App() {
  useEffect(() => {
    initGA();
  }, []);

  return (
    <HelmetProvider>
    <div className="App">

      <BrowserRouter>
        {/* Tracking component must live inside Router */}
        <AnalyticsListener />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Home scrollTo="about" />} />
          <Route path="/services" element={<Home scrollTo="services" />} />
          <Route path="/project" element={<Home scrollTo="project" />} />
          <Route path="/review" element={<Home scrollTo="review" />} />
          <Route path="/contact" element={<Home scrollTo="contact" />} />
        </Routes>
      </BrowserRouter>
      
    </div>
    </HelmetProvider>
  );
}

export default App;
