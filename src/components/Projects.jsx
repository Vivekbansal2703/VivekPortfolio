import './Projects.css'
import loopIcon from "../assets/loop.svg";
import horizoneIcon from "../assets/horizone.svg";
import blinkIcon from "../assets/blink.svg";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Loop",
      description: "Built a full-stack AI-powered car marketplace, Next.js 15, and Supabase, enabling secure user authentication, real-time listings, and AI-assisted car recommendations with seamless Prisma and Gemini API integration.",
      tools: ["Mongo DB", "Clerk", "Inngest", "Imagekit", "React JS"],
      liveLink: "https://loop-soical.vercel.app",
      imageSrc: loopIcon // Example path to an SVG or PNG
    },
    {
      id: 2,
      title: "Horizone",
      description: "Developed a desktop calendar with globally shared and synchronized calendars, allowing users to schedule meetings with other users",
      tools: ["Next JS", "Tailwind", "Gemini AI", "Prisma", "Shaden UI", "Clerk", "Arcjet"],
      liveLink: "https://horizone-ai.vercel.app",
      imageSrc: horizoneIcon // Example path to an SVG or PNG
    },
    {
      id: 3,
      title: "Blink AI",
      description: "Built an AI-powered SaaS application with subscription billing using the PERN stack, offering features like article generation, image editing, and resume analysis",
      tools: ["React JS", "Tailwind", "Gemini AI", "ClipDrop AI", "Cloudinary", "Clerk", "Neon"],
      liveLink: "https://blink-ai-red-ten.vercel.app",
      imageSrc: blinkIcon // Example path to an SVG or PNG
    }
  ]

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card card">
              <div className="project-header">
                <div className="project-icon">
                  <img src={project.imageSrc} alt={`${project.title} icon`} />
                </div>
                <h3 className="project-title">{project.title}</h3>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tools">
                {project.tools.map((tool, index) => (
                  <span key={index} className="tool-tag">{tool}</span>
                ))}
              </div>
              <div className="project-links">
                <a 
                  href={project.liveLink} 
                  className="btn project-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-external-link-alt"></i>
                  Live Link
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects