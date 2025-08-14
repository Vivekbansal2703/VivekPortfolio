import './Header.css'

function Header({ activeSection, scrollToSection }) {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <span className="logo-text">VB</span>
          </div>
          <nav className="nav">
            <ul className="nav-list">
              <li>
                <a 
                  href="#home" 
                  className={activeSection === 'home' ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('home')
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#projects" 
                  className={activeSection === 'projects' ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('projects')
                  }}
                >
                  Projects
                </a>
              </li>
              <li>
                <a 
                  href="#skills" 
                  className={activeSection === 'skills' ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('skills')
                  }}
                >
                  Skills
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  className={activeSection === 'contact' ? 'nav-link active' : 'nav-link'}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('contact')
                  }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header