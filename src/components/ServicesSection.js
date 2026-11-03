import React from 'react'
import venue1 from '../assets/venue1.jpg'
import venue2 from '../assets/venue2.jpg'
import './ServicesSection.css'

export default function ServicesSection() {
  const services = [
    "Professional Crew on The Day",
    "Coordinating & monitoring vendors preparation",
    "3x scheduled meeting, including Technical Meeting",
    "Wedding Guideline Book",
    "Wedding Checklist",
    "Help you to organize every technical details",
    "Standby 4-6 hours prior to the event.",
    "Morning calls on the day",
    "Sitting Arrangement",
    "Wedding report"
  ]

  return (
    <section className="services-section">
      <div className="section-title">Our Services</div>
      <h2>WEDDING ORGANIZER</h2>
      <div className="desc">
        Don’t risk your big day by handling all the preparations by our self.<br />
        You deserved to be happy and enjoy the moment of your life.
      </div>
      <div className="desc-small">
        Our Wedding Organizer team will help you to ensure your wedding day is running smoothly&nbsp;
        as memorable and hassle-free as possible. No more worries about missing the details,
        since your event will be managed by trained team member with specific jobdesc, and technically
        supported by updated tools, such as checklist, timeline, sitting arrangement chart, wedding program guidance, and so on.
      </div>
      <div className="services-content">
        <div className="services-list-card">
            <ul>
                {services.map((service, idx) => (
                <li key={idx}><span className="service-dot"></span>{service}</li>
                ))}
            </ul>
        </div>
        <div className="services-images">
            <img src={venue1} alt="Wedding Venue 1" className="services-image" />
            <img src={venue2} alt="Wedding Venue 2" className="services-image" />
        </div>
    </div>
    </section>
  )
}