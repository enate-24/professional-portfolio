import { FaCode, FaTools, FaNetworkWired, FaDatabase } from 'react-icons/fa'
import './Skills.css'

const Skills = () => {
  const skillCategories = [
    {
      icon: <FaCode />,
      title: 'Software Development',
      skills: ['PHP', 'Java', 'C++', 'C#', 'Python', 'MATLAB', 'SQL', 'HTML', 'CSS', 'JavaScript']
    },
    {
      icon: <FaTools />,
      title: 'Frameworks & Tools',
      skills: ['Angular', 'Node.js', 'Django', 'Flutter', 'ASP.NET', 'Figma', 'WordPress']
    },
    {
      icon: <FaNetworkWired />,
      title: 'Hardware & Networking',
      skills: ['Computer Maintenance', 'Printer Maintenance', 'Hardware Troubleshooting', 'Electronic Cabling', 'Internet Infrastructure', 'System Formatting']
    },
    {
      icon: <FaDatabase />,
      title: 'Database & Systems',
      skills: ['SQL Server', 'Oracle Virtual Box', 'Windows (7-11)', 'Linux (Kali, Ubuntu)']
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>{category.icon} {category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
