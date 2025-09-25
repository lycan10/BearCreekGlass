import React,{useState, useEffect} from 'react'
import logo from "../../assets/BearCreekLogo.png"
import ReactGA from "react-ga4";
import "./navbar.css"
import { Link, useNavigate } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { RiCloseLine } from "react-icons/ri";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
      setIsOpen(!isOpen);
    };

    useEffect(() => {
      if (isOpen) {
        document.body.classList.add("no-scroll");
      } else {
        document.body.classList.remove("no-scroll");
      }
    }, [isOpen]);

    const navigateToHome = () => {
        window.location.href = "/"; // navigates + reloads
      };
      const callNow = () => {
        ReactGA.event({
          category: "Button",
          action: "Click",
          label: "Call Button Clicked",
        });
        window.location.href = "tel:+18306297611"; 
        
      };
     
      const navigateToShop = () => {
        ReactGA.event({
          category: "Button",
          action: "Click",
          label: "Shop Button Clicked", 
        });
        window.open("https://madisoncables.com/", "_blank", "noopener,noreferrer");
      };
      
      const scrollToAbout = () => {
        setIsOpen(!isOpen);
        const aboutSection = document.getElementById("about");
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: "smooth" });
          window.location.hash = "about"; 
        }
      }; 
      
      const scrollToServices = () => {
        setIsOpen(!isOpen);
        const servicesSection = document.getElementById("services");
        if (servicesSection) {
          servicesSection.scrollIntoView({ behavior: "smooth" });
          window.location.hash = "services"; 
        }
      }; 
      
      const scrollToProjects = () => {
        setIsOpen(!isOpen);
        const projectSection = document.getElementById("project");
        if (projectSection) {
          projectSection.scrollIntoView({ behavior: "smooth" });
          window.location.hash = "project"; 
        }
      }; 
      
      const scrollToReviews = () => {
        setIsOpen(!isOpen);
        const reviewSection = document.getElementById("review");
        if (reviewSection) {
          reviewSection.scrollIntoView({ behavior: "smooth" });
          window.location.hash = "review"; 
        }
      };

      const scrollToContact = () => {
        setIsOpen(!isOpen);
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" });
          
          window.location.hash = "contact"; 
        }
      };
      
      
      // const scrollToContact = () => {
      //   const section = document.getElementById("contact");
      //   if (section) {
      //     section.scrollIntoView({ behavior: "smooth" });
      //     window.location.hash = "contact"; // ✅ survives reload
      //   }
      // };

 
      
  return (
    <div className='navbar'>
        {/* <div className="navbar-top">
            <p>Call Us: <span>800-459-4656</span> or <span>248-852-2055</span></p>
        </div> */}
        <div className="navbar-container">
            <div className="navbar-logo" onClick={navigateToHome}>
                <img src={logo} alt="Bear Creek Glass Texas" />
            </div>
            <div className="navbar-menu">
            <p><Link to="/">Home</Link></p>
                <p onClick={scrollToAbout} >  About</p>
                <p onClick={scrollToServices} >  Services</p>
                <p onClick={scrollToProjects} >  Gallery</p>
                <p onClick={scrollToReviews} >  Reviews</p>
                {/* <p onClick={scrollToContact} >  Contact</p> */}

            </div>
            <div className="navbar-cta">
                <div className="navbar-quote" onClick={callNow}>
                    <p>Get a Free Quote</p>
                </div>
                <div className="navbar-book" onClick={scrollToContact}>
                <p>Contact Us</p>
                </div>
            </div>
        </div>
        <div className="navbar-container-mobile"> 
      {/* Logo Section */}
      <div className="navbar-logo" onClick={navigateToHome}>
        <img src={logo} alt="Madison generator services" />
      </div>

      <div className="navbar-toggle" onClick={toggleMenu}>
        {isOpen ? <RiCloseLine size={28} /> : <RxHamburgerMenu size={28} />}
      </div>

      {/* Mobile Menu */}
      <div className={`navbar-menu ${isOpen ? "active" : ""}`}>
        <div className={"navbar-menu-content"}>
          <p><Link to="/" onClick={toggleMenu}>Home</Link></p>
          <p onClick={scrollToAbout} >  About</p>
                  <p onClick={scrollToServices} >  Services</p>
                  <p onClick={scrollToProjects} >  Gallery</p>
                  <p onClick={scrollToReviews} >  Reviews</p>
          <p onClick={() => { scrollToContact(); toggleMenu(); }}>Contact</p>

          {/* CTA Buttons Inside Mobile Menu */}
          <div className="navbar-cta">
            <div className="navbar-quote" onClick={callNow}>
              <p>Get a Free Quote</p>
            </div>
            <div className="navbar-book" onClick={scrollToContact}>
              <p>Contact Us</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Navbar