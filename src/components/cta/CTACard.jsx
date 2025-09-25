import React from 'react'

const CTACard = ({className ,icon, title}) => {
  return (
    <div className={`ctacard ${className}`}>
        <div className="cta-icon-container">
            {icon}
        </div>
        <p>{title}</p>
    </div>
  )
}

export default CTACard