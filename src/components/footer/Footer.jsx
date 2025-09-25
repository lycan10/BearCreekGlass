import React from 'react'
import "./footer.css"
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import { FaYoutube } from "react-icons/fa";

import logo from "../../assets/BearCreekLogo.png"

const Footer = () => {
  const navigateToHome = () => {
    window.location.href = "/"; // navigates + reloads
  };
  return (
    <div className='footer'>
        <div className="footer-container">
          <div className="footer-logo" onClick={navigateToHome}>
            <img src={logo} alt="Bear Creek Glass" />
          </div>
            <p>(830) 629-7611</p>
            <p>sales@madisonpowersystems.com</p>
            <p>1229 Industrial St H2, New Braunfels, TX 78130</p>
            <div className="footer-socials">
                <FaFacebook className="footer-social-items" />
                <FaInstagram className="footer-social-items"  />
                <RiTwitterXLine className="footer-social-items"  />
                <FaYoutube className="footer-social-items"  />
            </div>
            <p style={{fontSize: "14px", color:'grey'}}>&copy; {new Date().getFullYear()} Bear Creek Glass. All rights reserved.</p>


        </div>
    </div>
  )
}

export default Footer