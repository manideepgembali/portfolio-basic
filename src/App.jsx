import React from "react";
import Nav from "./components/Nav";
import ProjectCard from "./components/ProjectCard";

const projects = [
  {
    name: "bookhub",
    repo: "https://github.com/manideepgembali/bookhub",
    desc: "A JavaScript project with CSS frontend for browsing books.",
    languages: [
      { name: "JavaScript", percent: 58.3 },
      { name: "CSS", percent: 36.6 },
      { name: "HTML", percent: 5.1 },
    ],
  },
  {
    name: "nxtTrendz",
    repo: "https://github.com/manideepgembali/nxtTrendz",
    desc: "A trendy UI project built with modern JavaScript and CSS.",
    languages: [
      { name: "JavaScript", percent: 56.7 },
      { name: "CSS", percent: 38.9 },
      { name: "HTML", percent: 4.4 },
    ],
  },
  {
    name: "JobbyApp",
    repo: "https://github.com/manideepgembali/JobbyApp",
    desc: "Job listing UI with filtering and responsive design.",
    languages: [
      { name: "JavaScript", percent: 65 },
      { name: "CSS", percent: 29.2 },
      { name: "HTML", percent: 5.8 },
    ],
  },
  {
    name: "multi-step-form-complete",
    repo: "https://github.com/manideepgembali/multi-step-form-complete",
    desc: "A polished multi-step form built with TypeScript.",
    languages: [
      { name: "TypeScript", percent: 83.1 },
      { name: "CSS", percent: 13.7 },
      { name: "JavaScript", percent: 2 },
      { name: "HTML", percent: 1.2 },
    ],
  },
];

export default function App() {
  return (
    <div>
      <Nav />
      <main className="container">
        <section id="hero" className="hero">
          <div className="hero-inner">
            <h1>Manideep Gembali</h1>
            <p className="lead">Frontend Developer</p>
            <p className="summary">
              I build clean, accessible, and delightful web experiences. This
              portfolio highlights select projects sourced from my GitHub
              repositories.
            </p>
            <div className="cta-row">
              <a className="btn primary" href="#projects">
                See projects
              </a>
              <a
                className="btn"
                href="https://github.com/manideepgembali"
                target="_blank"
                rel="noreferrer"
              >
                My GitHub
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="card highlight">React • Vite • Modern UI</div>
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Selected Projects</h2>
          <p className="muted">
            A showcase of work pulled directly from your public repositories.
          </p>
          <div className="grid">
            {projects.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skills-grid">
            <div className="skill">React</div>
            <div className="skill">HTML</div>
            <div className="skill">CSS</div>
            <div className="skill">JavaScript / TypeScript</div>
            <div className="skill">Node js</div>
            <div className="skill">Bootstrap</div>
            <div className="skill">Accessibility</div>
            <div className="skill">CSS Animations</div>
          </div>
        </section>

        <section id="contact" className="section card">
          <h2>Contact</h2>
          <p>
            Want to collaborate?
            <br />
          </p>
          <p>
            <a href="mailto:gembalimanideep@gmail.com" target="_blank">
              Gmail{" "}
            </a>
          </p>
          <p>
            <a href="https://github.com/manideepgembali" target="_blank">
              Github
            </a>
          </p>
          <p>
            <a
              href="https://www.linkedin.com/in/manideep-gembali/"
              target="_blank"
            >
              LinkedIn{" "}
            </a>
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} Manideep Gembali — Built with React +
          Vite
        </p>
      </footer>
    </div>
  );
}
