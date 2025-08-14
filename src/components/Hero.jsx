import './Hero.css'

function Hero({ scrollToSection }) {
  return (
    <section id="home" className="hero section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="hero-name">Vivek Bansal</span>
              <span className="hero-role">Full Stack Developer</span>
            </h1>
            <p className="hero-description">
              Full Stack Developer skilled in building scalable, responsive web applications, 
              with expertise in integrating AI-powered features. Proficient in React.js, Node.js, 
              Express, MongoDB, and modern UI frameworks, with a focus on performance, usability, 
              and innovative solutions.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn"
                onClick={() => scrollToSection('projects')}
              >
                <i className="fas fa-code"></i>
                View Projects
              </button>
              <a 
                href="mailto:vivekbansal.official@gmail.com" 
                className="btn btn-secondary"
              >
                <i className="fas fa-envelope"></i>
                Get In Touch
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-avatar">
              <div className="avatar-bg"></div>
              <div className="avatar-content">
                <i className="fas fa-code"></i>
              </div>
            </div>
            <div className="floating-icons">
              <div className="floating-icon" style={{"--delay": "0s"}}>
                <i className="fab fa-react"></i>
              </div>
              <div className="floating-icon" style={{"--delay": "1s"}}>
                <i className="fab fa-node-js"></i>
              </div>
              <div className="floating-icon" style={{"--delay": "2s"}}>
                <i className="fab fa-python"></i>
              </div>
              <div className="floating-icon" style={{"--delay": "3s"}}>
                <i className="fab fa-js-square"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero