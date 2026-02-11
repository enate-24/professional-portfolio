import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      title: 'Data Encoder',
      company: 'Massive Tech (Partnered with Ethiopian Meteorological Institute)',
      location: 'Adama, Ethiopia',
      date: 'January 2023 – June 2023',
      responsibilities: [
        'Led data rescue initiatives for critical historical meteorological archives',
        'Managed large-scale scanning and encoding of hardcopy records into organized digital databases',
        'Guaranteed 100% data integrity while meeting strict deadlines for historical preservation'
      ]
    },
    {
      title: 'Team Leader & Developer',
      company: 'ICT Incubation Center, Dilla University',
      date: '2020 – 2022',
      responsibilities: [
        'Developed a secure Stock Exchange Brokerage Platform using Angular and Node.js',
        'Designed and launched Walia Tour and Travel website using Figma and WordPress',
        'Selected for advanced entrepreneurship training and showcased projects at university technology exhibitions'
      ]
    },
    {
      title: 'Website Development Intern',
      company: 'South ICT',
      location: 'Hawassa, Ethiopia',
      date: '2 Months',
      responsibilities: [
        'Assisted in full-lifecycle website development and software implementation',
        'Provided hardware maintenance and technical troubleshooting for office infrastructure',
        'Authored technical documentation, including software requirements and user manuals'
      ]
    },
    {
      title: 'Lead Researcher/Developer (B.Sc. Final Project)',
      company: 'Dilla University',
      responsibilities: [
        'Designed Supermarket & Stock Management System with automated stock prediction and forecasting using Python Django'
      ]
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Work & Project Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                {exp.location && <p className="timeline-location">{exp.location}</p>}
                {exp.date && <p className="timeline-date">{exp.date}</p>}
                <ul>
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
