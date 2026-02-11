import { FaGraduationCap, FaCertificate, FaAward } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const educationData = [
    {
      icon: <FaGraduationCap />,
      title: 'Bachelor of Science in Computer Science',
      institution: 'Dilla University, College of Engineering & Technology',
      date: '2018 – 2022 (2011 – 2014 E.C.)',
      detail: 'CGPA: 2.29'
    },
    {
      icon: <FaCertificate />,
      title: 'Professional Development Certificate',
      institution: 'Dilla University',
      date: '2022',
      detail: 'Leadership, Entrepreneurship, Professional Ethics, CV Writing, Interview Skills, and Basic Statistics (SPSS)'
    },
    {
      icon: <FaAward />,
      title: 'Incubation Center Certificate',
      institution: 'Industry Linkage & Technology Transfer Directorate Office',
      detail: 'Entrepreneurship and technical skills training as a project lead'
    }
  ]

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education & Certifications</h2>
        <div className="education-grid">
          {educationData.map((edu, index) => (
            <div key={index} className="education-card">
              <div className="education-icon">{edu.icon}</div>
              <h3>{edu.title}</h3>
              <p className="institution">{edu.institution}</p>
              {edu.date && <p className="date">{edu.date}</p>}
              <p className="detail">{edu.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
