import React from 'react'
import ServicesCard from './ServicesCard'
import s1 from "../../assets/gallery/Beveled_Mirror.jpg"
import s2 from "../../assets/gallery/CommercialStorefront.jpg"
import s3 from "../../assets/gallery/CommercialStorefront2.jpg"
import s4 from "../../assets/gallery/FramelessShower.jpg"
import s5 from "../../assets/gallery/FramelessShower.jpg"
import s6 from "../../assets/gallery/SingleDoorFramelessShower.jpg"

import "../services/services.css"

const Projects = () => {
  return (
    <div className='services'>
        <div className="services-container" id="project">
            <div className="services-header">
                <h1>Gallery</h1>
                <p>From homes to businesses, our gallery reflects craftsmanship you can trust.</p>
            </div>
            <div className="sevices-display-container">
                <div className="sevices-display">
                    <div className="services-display-smaller services-up">
                        <ServicesCard img={s1} title= "Beveled Mirror"  />
                        <ServicesCard img={s2} title= "Commercial Store Front " />
                    </div>
                    <ServicesCard img={s3} title= "Commercial Store Front 2" />
                </div>
                <div className="sevices-display">
                    <ServicesCard img={s4} title= "Frameless Shower" />
                    <div className="services-display-smaller services-down">
                        <ServicesCard img={s5} title= "Frameless Shower 2" />
                        <ServicesCard img={s6} title= "Single Door Frameless Shower " />
                    </div>
                </div>
            
            </div>
        </div>
    </div>
  )
}

export default Projects;