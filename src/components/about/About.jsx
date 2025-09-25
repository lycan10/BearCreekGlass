import React, { useState } from "react";

import "./about.css";

const About = () => {
  const [showMore, setShowMore] = useState(false);
  return (
    <div className="about">
      <div className="about-container" id="about">
        <div className="about-title">
          <h1>About</h1>
        </div>
        <div className="about-content">
          <p>
            <strong>Bear Creek Glass</strong> is passionate about
            bringing clarity, style, and functionality to every space we touch.
            For years, our team has been the trusted choice for homeowners,
            builders, and businesses seeking exceptional window and glass
            solutions across the real estate market. From contemporary homes to
            large commercial projects, we pride ourselves on elevating
            properties with custom glass installations that blend beauty and
            practicality.
          </p>

          <div className={`about-extra ${showMore ? "open" : ""}`}>
          <p>
            We believe that glass is more than a material — it’s a way to
            transform light, space, and atmosphere. That’s why we combine
            time-honored craftsmanship with innovative techniques to create
            results that are as striking as they are durable. Every project is
            approached with an eye for detail and a commitment to delivering
            seamless, lasting finishes.
          </p>

          <p>
            Our expertise covers a wide range of applications, including
            residential windows, custom shower enclosures, glass railings,
            storefronts, and commercial partitions. Whether you’re refreshing a
            single room, enhancing curb appeal, or designing an entire building,
            we provide solutions tailored to your vision and needs. No matter
            the scale, we treat every installation with precision and care.
          </p>

          <p>
            Above all, we value the trust our clients place in us. At Bear Creek
            Glass, we stand behind our work with integrity and personalized
            service, ensuring every customer enjoys a smooth experience from
            consultation to completion. With premium materials, thoughtful
            design, and meticulous installation, we make sure your glass
            features look stunning and perform beautifully for years to come.
          </p>
          </div>
          <div
            className="about-learn-more"
            onClick={() => setShowMore((prev) => !prev)}
          >
            <p>{showMore ? "Show Less" : "Learn More"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
