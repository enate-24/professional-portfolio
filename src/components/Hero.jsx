import './Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Hi, I'm <span className="highlight">Abebe Zewde</span></h1>
          <h2>IT Professional | Full-Stack Developer | Hardware Specialist</h2>
          <p>Transforming ideas into digital solutions with 3+ years of experience</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Get In Touch</a>
            <a href="#experience" className="btn btn-secondary">View Work</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
