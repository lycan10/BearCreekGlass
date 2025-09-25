import { useEffect } from "react";
import Navbar from "../../components/navbar/Navbar";
import Header from "../../components/header/Header";
import About from "../../components/about/About";
import Services from "../../components/services/Services";
import Stats from "../../components/stats/Stats";
import Partners from "../../components/partners/Partners";
import Reviews from "../../components/reviews/Reviews";
import Footer from "../../components/footer/Footer";
import CTA from "../../components/cta/CTA";
import Projects from "../../components/project/Project";
import ScrollToTop from "react-scroll-to-top";

import { Helmet } from "react-helmet-async";

const Home = ({ scrollTo }) => {
  useEffect(() => {
    if (scrollTo) {
      setTimeout(() => {
        document
          .getElementById(scrollTo)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100); // delay 100ms
    }
  }, [scrollTo]);
  return (
    <div className="home">
      <Helmet>
        <title>Bear Creek Glass | Residential & Commercial Glass Experts</title>
        <meta
          name="description"
          content="Bear Creek Glass provides expert glass repair, installation, and replacement services for homes and businesses across Texas."
        />
        <meta
          name="keywords"
          content="glass repair, glass installation, commercial glass, shower enclosures, storefront glass"
        />
        <link rel="canonical" href="https://bearcreekglass.com/" />
      </Helmet>
      <div className="home-container">
        <Navbar />
        <Header />
        <About />
        <Services />
        <Stats />
        <Projects />
        <Partners />
        <Reviews />
        <CTA />
        <Footer />
        <ScrollToTop smooth />
      </div>
    </div>
  );
};

export default Home;
