import './Skills.css'

function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "fas fa-code",
      skills: ["Python", "C++", "Java", "JavaScript", "SQL"],
      color: "#14B8A6"
    },
    {
      title: "Frontend Development", 
      icon: "fas fa-palette",
      skills: ["HTML5", "CSS3", "React.js", "Next.js", "Tailwind CSS", "Bootstrap"],
      color: "#F97316"
    },
    {
      title: "Backend Development",
      icon: "fas fa-server", 
      skills: ["Node.js", "Express.js", "REST APIs", "MongoDB"],
      color: "#8B5CF6"
    },
    {
      title: "Development Tools",
      icon: "fas fa-tools",
      skills: ["Git", "GitHub", "VS Code", "Postman", "Netlify", "Vercel", "Cursor"],
      color: "#EF4444"
    }
  ]

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category card">
              <div className="category-header">
                <div 
                  className="category-icon"
                  style={{ background: `linear-gradient(135deg, ${category.color}, ${category.color}dd)` }}
                >
                  <i className={category.icon}></i>
                </div>
                <h3 className="category-title">{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex} 
                    className="skill-item"
                    style={{ 
                      background: `${category.color}15`,
                      borderColor: `${category.color}30`,
                      color: category.color
                    }}
                  >
                    {skill}
                  </div>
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