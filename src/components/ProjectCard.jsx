import React from 'react'

export default function ProjectCard({ project }) {
  return (
    <article className="project">
      <div className="project-head">
        <h3>{project.name}</h3>
        <div className="lang-row">
          {project.languages.map(l => (
            <span key={l.name} className="lang">{l.name} {Math.round(l.percent)}%</span>
          ))}
        </div>
      </div>

      <p className="project-desc">{project.desc}</p>
      <div className="project-actions">
        <a className="btn" href={project.repo} target="_blank" rel="noreferrer">View on GitHub</a>
      </div>
    </article>
  )
}
