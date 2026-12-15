import { useState } from 'react'
import link from './assets/linkdin.png'
import git from './assets/github.jpg'
import dim from './assets/dimage.jpg'
import './App.css'

function App() {
  const [name] = useState("Deepak Pulluru")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const experienceAndEducation = [
    {
      type: "Internship",
      title: "Blackbucks Project Intern (AI & ML)",
      organization: "Blackbucks • Remote | Duration: 4 Months",
      highlights: [
        "Developed a deep learning model using Convolutional Neural Networks (CNN) to classify Indian Sign Language (ISL) gestures against complex and varied backgrounds.",
        "Curated and pre-processed a custom gesture image dataset to improve model robustness against real-world environmental variations such as lighting, noise, and background clutter.",
        "Implemented and tuned the CNN architecture to achieve high gesture recognition accuracy, improving practical sign language interpretation.",
      ],
    },
    {
      type: "Education",
      title: "B.Tech in Computer Science & Engineering (AI & ML)",
      organization: "Sri Venkateswara College of Engineering",
      description:
        "Specialized in Artificial Intelligence and Machine Learning while building full-stack applications across Python, .NET, React, and relational databases.",
    },
  ]

  const skills = [
    {
      category: "AI & Machine Learning",
      items: [
        "Python",
        "Scikit-learn",
        "TensorFlow / Keras",
        "OpenCV",
        "CNN",
        "XGBoost",
        "AdaBoost",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
      ],
    },
    {
      category: "Backend & APIs",
      items: [
        "C#",
        "ASP.NET Core (Web API / MVC)",
        "Entity Framework Core",
        "Django",
        "Flask",
        "REST APIs",
        "Postman",
      ],
    },
    {
      category: "Frontend",
      items: ["React", "JavaScript", "HTML5", "CSS3"],
    },
    {
      category: "Databases, Cloud & DevOps",
      items: [
        "SQL Server",
        "PostgreSQL (Supabase)",
        "MySQL",
        "SQLite",
        "Microsoft Azure",
        "Azure DevOps",
        "Docker",
        "Terraform",
        "Git & GitHub",
      ],
    },
  ]

  const certifications = [
    "Programming Essentials in Python – Cisco Certification",
    "Python (Basic) – HackerRank",
    "Cloud Computing – NPTEL Certification",
  ]

  const strengths = [
    "Initiative-taking and enthusiastic",
    "Adaptability to unfamiliar environments",
    "Multilingual communicator",
  ]

  const projects = [
    {
      title: "FouserBot - Agent-Based AI Telegram Fitness Coach",
      category: "AI / ML",
      description:
        "An AI-powered Telegram fitness bot with multi-step user profiling, persistent PostgreSQL chat memory, and personalized workout and nutrition guidance.",
      tech: ["Python", "Gemini API", "python-telegram-bot", "Supabase", "Railway"],
      github: "https://github.com/Deepakpulluru/Fouserbot",
    },
    {
      title: "Indian Sign Language (ISL) Gesture Classification",
      category: "AI / ML",
      description:
        "A computer vision pipeline trained with Convolutional Neural Networks to classify real-time Indian Sign Language hand gestures.",
      tech: ["Python", "TensorFlow / Keras", "OpenCV", "CNN"],
      github: "https://github.com/Deepakpulluru/ISL_gesture_classifier",
    },
    {
      title: "Fuel Consumption & Driver Profile Web App",
      category: "Full-Stack ML",
      description:
        "An end-to-end Flask and MySQL web application featuring user authentication, a 5-model regression comparison dashboard, and real-time Random Forest inference across 20 vehicle telemetry features—classifying drivers into 5 efficiency tiers (Eco to Aggressive) with actionable driving feedback.",
      tech: ["Python", "Flask", "MySQL", "Scikit-learn", "Pandas", "NumPy"],
      github: "https://github.com/Deepakpulluru/Fuel_prdiction",
    },
    {
      title: "Service Help Desk System",
      category: ".NET Full Stack",
      description:
        "A full-stack ticketing and support system built with a layered Data Access, Web API, and React frontend architecture with automated CI/CD deployment.",
      tech: ["ASP.NET Core Web API", "C#", "React", "SQLite", "Azure DevOps"],
    },
    {
      title: "Anime Recommendation System",
      category: "AI / ML",
      description:
        "A content-based recommendation engine built with K-Nearest Neighbors (KNN) and cosine similarity that suggests anime titles based on preferred genres, minimum rating thresholds, and community popularity.",
      tech: ["Python", "Scikit-learn", "Pandas", "KNN"],
      github: "https://github.com/Deepakpulluru/Recommendation-system",
    },
  ]

  const categories = ["All", "AI / ML", "Full-Stack ML", ".NET Full Stack"]

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  return (
    <div className="container" id="top">
      <nav className="navbar">
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#credentials">Certifications</a>
        </div>
        <a
          href="/DeepakPulluru.pdf"
          download="DeepakPulluru.pdf"
          className="resume-btn"
        >
          Download Resume
        </a>
      </nav>

      <header className="hero">
        <img className="profile-pic" src={dim} alt="Deepak Pulluru" />
        <h1>{name}</h1>
        <p className="tagline">
          Computer Science (AI &amp; ML) Graduate &bull; .NET Full-Stack &amp; Python Developer
        </p>

        <section className="social-media">
          <ul className="social-links">
            <li>
              <a
                href="https://www.linkedin.com/in/deepak-pulluru-6b4985264"
                target="_blank"
                rel="noreferrer"
              >
                <img src={link} alt="LinkedIn" width={24} />
                <b>LinkedIn</b>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Deepakpulluru"
                target="_blank"
                rel="noreferrer"
              >
                <img src={git} alt="GitHub" width={24} />
                <b>GitHub</b>
              </a>
            </li>
            <li>
              <a href="mailto:p.deepak5188@gmail.com">
                <b>p.deepak5188@gmail.com</b>
              </a>
            </li>
          </ul>
        </section>
      </header>

      <section className="about" id="about">
        <h2>About</h2>
        <p>
          I am Deepak Pulluru, a Computer Science graduate specializing in
          Artificial Intelligence &amp; Machine Learning. While my primary focus
          started in AI and ML, my journey expanded into full-stack development
          through the Microsoft ecosystem. I have built practical projects in
          both .NET Full Stack and AI/ML, and I am continuously improving my
          skills to match the current pace of the tech industry—working toward
          combining both domains into unified, intelligent applications.
        </p>
      </section>

      <section className="experience" id="experience">
        <h2>Experience &amp; Education</h2>
        <div className="timeline-grid">
          {experienceAndEducation.map((item, index) => (
            <div className="timeline-card" key={index}>
              <span className="timeline-badge">{item.type}</span>
              <h3>{item.title}</h3>
              <p className="timeline-org">{item.organization}</p>
              {item.highlights ? (
                <ul className="timeline-list">
                  {item.highlights.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p>{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="section-header">
          <h2>Projects</h2>
          <div className="filter-bar">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div className="project-card" key={index}>
              <span className="project-badge">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-tags">
                {project.tech.map((item, i) => (
                  <span className="tag" key={i}>
                    {item}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View on GitHub &rarr;
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Live Demo &rarr;
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="skills" id="skills">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skills.map((skillGroup, index) => (
            <div className="skill-card" key={index}>
              <h3>{skillGroup.category}</h3>
              <div className="tech-tags">
                {skillGroup.items.map((skill, i) => (
                  <span className="tag" key={i}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="credentials" id="credentials">
        <h2>Certifications &amp; Strengths</h2>
        <div className="credentials-grid">
          <div className="credential-card">
            <h3>Certifications</h3>
            <ul className="credential-list">
              {certifications.map((cert, index) => (
                <li key={index}>{cert}</li>
              ))}
            </ul>
          </div>

          <div className="credential-card">
            <h3>Strengths</h3>
            <ul className="credential-list">
              {strengths.map((strength, index) => (
                <li key={index}>{strength}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} {name}. Built with React &amp; Vite.</p>
        <div className="footer-links">
          <a href="mailto:p.deepak5188@gmail.com">Email</a>
          <a
            href="https://github.com/Deepakpulluru"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/deepak-pulluru-6b4985264"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="#top">Back to Top &uarr;</a>
        </div>
      </footer>
    </div>
  )
}

export default App