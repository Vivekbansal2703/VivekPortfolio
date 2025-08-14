import './Contact.css'

function Contact() {
  const contactInfo = [
    {
      icon: "fas fa-envelope",
      label: "Email",
      value: "vivekbansal.official@gmail.com",
      link: "mailto:vivekbansal.official@gmail.com"
    },
    {
      icon: "fab fa-linkedin",
      label: "LinkedIn", 
      value: "linkedin.com/in/vivek-bansal-5170632a6",
      link: "https://linkedin.com/in/vivek-bansal-5170632a6"
    },
    {
      icon: "fab fa-github",
      label: "GitHub",
      value: "github.com/Vivekbansal2703",
      link: "https://github.com/Vivekbansal2703"
    },
    {
      icon: "fas fa-phone",
      label: "Phone",
      value: "8864877771",
      link: "tel:8864877771"
    },
    {
      icon: "fas fa-map-marker-alt",
      label: "Location",
      value: "Ghaziabad",
      link: null
    }
  ]

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-intro">
            <p className="contact-text">
              Ready to collaborate on your next project? I'm always excited to work on 
              innovative solutions and bring ideas to life. Let's connect and discuss how 
              we can build something amazing together.
            </p>
          </div>
          <div className="contact-grid">
            {contactInfo.map((contact, index) => (
              <div key={index} className="contact-item card">
                <div className="contact-icon">
                  <i className={contact.icon}></i>
                </div>
                <div className="contact-details">
                  <h4 className="contact-label">{contact.label}</h4>
                  {contact.link ? (
                    <a 
                      href={contact.link}
                      className="contact-value"
                      target={contact.link.startsWith('http') ? "_blank" : "_self"}
                      rel={contact.link.startsWith('http') ? "noopener noreferrer" : ""}
                    >
                      {contact.value}
                    </a>
                  ) : (
                    <span className="contact-value">{contact.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p>&copy; 2025 Vivek Bansal. All rights reserved.</p>
            <div className="footer-links">
              <a href="https://github.com/Vivekbansal2703" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/vivek-bansal-5170632a6" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="mailto:vivekbansal.official@gmail.com">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}

export default Contact