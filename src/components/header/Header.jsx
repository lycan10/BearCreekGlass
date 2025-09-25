import React from "react";
import banner from "../../assets/window-bann.jpg";
import "./header.css";
import ReactGA from "react-ga4";

const Header = () => {
  const navigateToShop = () => {
    ReactGA.event({
      category: "Button",
      action: "Click",
      label: "Shop Button Clicked",
    });
    window.open("https://madisoncables.com/", "_blank", "noopener,noreferrer");
  };
  const callNow = () => {
    ReactGA.event({
      category: "Button",
      action: "Click",
      label: "Call Button Clicked",
    });
    window.location.href = "tel:+18306297611"; 
  };
  return (
    <div className="header">
      <img src={banner} alt="Madison generator services" />
      <div className="header-content">
        <h3>Bear Creek Glass</h3>
        <h1>Custom Glass Solutions for Homes & Businesses</h1>
        <p>
          Bear Creek Glass specializes in premium window installations and
          custom glass features. From elegant shower enclosures and handrail
          systems to commercial storefronts and interior glass walls, we bring
          clarity, and style to every project.
        </p>

        <div className="navbar-cta header-cta">
          <div className="navbar-book" onClick={callNow}>
            <p style={{ color: "white" }}>Get a Free Quote</p>
          </div>
          {/* <div className="navbar-book" onClick={navigateToShop}>
            <p>Contact Us</p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Header;
