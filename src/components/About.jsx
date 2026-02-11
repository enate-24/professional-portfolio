import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>A dedicated and skilled Computer Science graduate from Dilla University with a strong background in software development, hardware maintenance, and network infrastructure. Proven track record in developing full-stack applications and providing technical support.</p>
            <p>As a tenant of the ICT Business Incubation Center, I've gained recognized expertise in UI/UX design and innovative project implementation. I bring 3+ years of freelance experience delivering end-to-end IT solutions for local businesses and organizations.</p>
            <div className="about-info">
              <div className="info-item">
                <FaMapMarkerAlt />
                <span>Arsi Asella, Ethiopia</span>
              </div>
              <div className="info-item">
                <FaPhone />
                <span>+251 934942672</span>
              </div>
              <div className="info-item">
                <FaEnvelope />
                <span>AbebeZewde21@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
