import React from 'react'
import s1 from "../../assets/window-image.jpg"


import "./stats.css"
import StatsCard from './StatsCard'

const Stats = () => {
  return (
    <div className='stats'>
        <div className="stats-container">
            <div className="services-header">
                <h1>Our Numbers</h1>
            </div>
            <div className="stats-display-container">
                <div className="stats-image">
                    <img src={s1} alt="" />
                </div>
                    <div className="stats-main-right">
                    <div className="stats-main-text">
    <p>Since our founding, Bear Creek Glass has been dedicated to transforming spaces with precision-crafted glass solutions. What began as a small team of specialists has grown into a trusted partner for homeowners, builders, and businesses seeking elegant, durable glass installations across residential and commercial markets.</p>
    <p>Today, we focus on creating custom glass features that elevate both form and function. From replacing foggy windows to designing sleek storefronts, wine rooms, and interior glass walls, our expertise ensures every project blends clarity, style, and long-lasting performance.</p>
</div>

                    <div className="stats-display">
                        <StatsCard title="13000+" content= "Happy Clients" />
                        <StatsCard title="5" content= "Professionals" />
                        <StatsCard title="100,000+" content= "Windows installed" />
                        <StatsCard title="1000+" content= "units sold" />
                        <StatsCard title="58+" content= "Years of Experience" />
                        <StatsCard title="20+" content= "Trusted Partners" />
                    </div>
                    </div>
            </div>
        </div>
    </div>
  )
}

export default Stats