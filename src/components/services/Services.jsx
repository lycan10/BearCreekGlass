import React from "react";

import s1 from "../../assets/residential.jpg";
import s2 from "../../assets/business.jpg";

import "./services.css";

const Services = () => {
  return (
    <div className="services">
      <div className="services-container" id="services">
        <div className="services-header">
          <h1>Our Services</h1>
          <p>
            Bear Creek Glass provides homeowners, builders, and businesses with
            high-quality, reliable, and custom glass solutions designed to
            enhance every space.
          </p>
        </div>
        <div className="sevices-display-container">
          <div className="sevices-display-image">
            <img src={s1} alt="Residential Window Installation" />
          </div>
          <div className="sevices-display-text">
          <h1>Residential glass products</h1>
            <p>
              At <strong>Bear Creek Glass</strong>, we specialize in creating
              glass solutions that bring light, beauty, and functionality to
              every space. From elegant shower enclosures and custom table tops
              to modern glass railings and wine rooms, our residential services
              are designed to enhance your home with style and durability.
              Whether you need a simple window replacement or a fully customized
              installation, our team delivers craftsmanship you can count on.
            </p>

            <p>Our services includes:</p>

            <ul>
              <li>Foggy & broken window replacement</li>
              <li>Shower enclosures</li>
              <li>Bathroom & gym mirrors</li>
              <li>Exterior & interior doors</li>
              <li>Glass handrail systems</li>
              <li>Painted glass backsplashes</li>
              <li>Custom table tops</li>
              <li>Glass wall systems</li>
              <li>Cabinet glass & shelves</li>
              <li>Wine rooms</li>
            </ul>
          </div>
        </div>
        <div className="sevices-display-container reverse">
          <div className="sevices-display-text">
            <h1>Commercial glass products</h1>
            <p>
              For businesses, we provide commercial glass systems that make a
              lasting impression while meeting the highest standards of safety
              and performance. From sleek storefronts and frameless doors to
              multi-story building installations and conference room enclosures,
              our work helps define spaces with clarity and sophistication. No
              matter the project size, Bear Creek Glass is committed to
              precision, quality, and customer satisfaction.
            </p>

            <p>Our services includes:</p>

            <ul>
              <li>Multi-story building glass installations</li>
              <li>Commercial glass handrail systems</li>
              <li>Interior glass privacy rooms</li>
              <li>Glass wall systems</li>
              <li>Counter partitions &amp; pass-thru windows</li>
              <li>Storefronts</li>
              <li>Resistant &amp; safety glass</li>
              <li>Business entrances</li>
              <li>Heavy glass &amp; frameless commercial doors</li>
              <li>Custom conference table tops</li>
            </ul>
          </div>
          <div className="sevices-display-image">
            <img src={s2} alt="Commercial Window Installation" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
