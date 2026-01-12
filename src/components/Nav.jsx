import React from "react";

export default function Nav() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <a className="logo" href="#hero">
          Manideep
        </a>
        <nav className="top-nav">
          <a href="#about" onClick={smooth}>
            About
          </a>
          <a href="#projects" onClick={smooth}>
            Projects
          </a>
          <a href="#skills" onClick={smooth}>
            Skills
          </a>
          <a href="#contact" onClick={smooth}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

function smooth(e) {
  e.preventDefault();
  const href = e.currentTarget.getAttribute("href");
  document
    .querySelector(href)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}
