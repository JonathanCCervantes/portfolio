import { useState, useEffect, useRef } from "react";
import {
  personalInfo,
  workExperience,
  projects,
  skills,
  tools,
  education,
} from "./data/portfolio";
import "./App.css";

// ─── Utility: scroll reveal hook ───────────────────────────
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── NAV ───────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];
  const scroll = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  return (
    <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <span className="nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        TAN
      </span>
      <button className="nav__burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span /><span /><span />
      </button>
      <ul className={`nav__links ${menuOpen ? "nav__links--open" : ""}`}>
        {links.map((l) => (
          <li key={l}><button onClick={() => scroll(l)}>{l}</button></li>
        ))}
      </ul>
    </nav>
  );
}

// ─── HERO ──────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero__inner">
        <div className="hero__text">
          <p className="hero__eyebrow">Portfolio · Graphic & Visual Designer</p>
          <h1 className="hero__name">
            {personalInfo.name.split(" ").map((word, i) => (
              <span key={i} className="hero__word">{word} </span>
            ))}
          </h1>
          <p className="hero__bio">{personalInfo.bio}</p>
          <div className="hero__actions">
            <a href={`mailto:${personalInfo.email}`} className="btn btn--primary">
              Get in Touch
            </a>
            <button
              className="btn btn--outline"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Work
            </button>
          </div>
        </div>
        <div className="hero__photo-wrap">
          <div className="hero__photo-ring" />
          <img
            src={personalInfo.photo}
            alt={personalInfo.name}
            className="hero__photo"
            onError={(e) => { e.target.src = "https://placehold.co/320x380/C8A96E/181818?text=JCC"; }}
          />
        </div>
      </div>
      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}

// ─── SECTION HEADER ────────────────────────────────────────
function SectionHeader({ label, title }) {
  return (
    <Reveal>
      <div className="section-header">
        <span className="section-label">{label}</span>
        <h2 className="section-title">{title}</h2>
        <div className="section-rule" />
      </div>
    </Reveal>
  );
}

// ─── EXPERIENCE ────────────────────────────────────────────
function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeader label="Career" title="Work Experience" />
        <div className="timeline">
          {workExperience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.1}>
              <div className="timeline__item">
                <div className="timeline__dot" />
                <div className="timeline__card">
                  <div className="timeline__meta">
                    <span className="timeline__company">{job.company}</span>
                    <span className="timeline__period">{job.period}</span>
                  </div>
                  <h3 className="timeline__role">{job.role}</h3>
                  <p className="timeline__desc">{job.description}</p>
                  <div className="tag-row">
                    {job.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS ──────────────────────────────────────────────
function Projects() {
  const [active, setActive] = useState("All");
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="section section--alt" id="projects">
      <div className="container">
        <SectionHeader label="Work" title="Portfolio & Projects" />
        <div className="filter-row">
          {categories.map((c) => (
            <button
              key={c}
              className={`filter-btn ${active === c ? "filter-btn--active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <div className="project-card">
                <div className="project-card__img-wrap">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="project-card__img"
                    onError={(e) => {
                      e.target.src = `https://placehold.co/600x400/E8E4DC/6B6B6B?text=${encodeURIComponent(p.category)}`;
                    }}
                  />
                  <div className="project-card__overlay">
                    <a href={p.link} className="project-card__link" target="_blank" rel="noreferrer">
                      View Project ↗
                    </a>
                  </div>
                </div>
                <div className="project-card__body">
                  <span className="project-card__cat">{p.category}</span>
                  <h3 className="project-card__title">{p.title}</h3>
                  <p className="project-card__desc">{p.description}</p>
                  <div className="tag-row">
                    {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS & TOOLS ────────────────────────────────────────
function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeader label="Expertise" title="Skills & Tools" />
        <div className="skills-layout">
          <Reveal>
            <div className="skills-block">
              <h3 className="skills-block__title">Core Competencies</h3>
              <div className="skill-pills skill-pills--core">
                {skills.competent.map((s) => (
                  <span key={s} className="skill-pill skill-pill--core">{s}</span>
                ))}
              </div>
              <h3 className="skills-block__title" style={{ marginTop: "2rem" }}>Familiar With</h3>
              <div className="skill-pills">
                {skills.familiar.map((s) => (
                  <span key={s} className="skill-pill">{s}</span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="skills-block">
              <h3 className="skills-block__title">Tools — Proficient</h3>
              <div className="tools-grid">
                {tools.proficient.map((t) => (
                  <div key={t.name} className="tool-chip">
                    <span className="tool-chip__icon">{t.icon}</span>
                    <span className="tool-chip__name">{t.name}</span>
                  </div>
                ))}
              </div>
              <h3 className="skills-block__title" style={{ marginTop: "2rem" }}>Tools — Acquainted</h3>
              <div className="tools-grid">
                {tools.acquainted.map((t) => (
                  <div key={t.name} className="tool-chip tool-chip--light">
                    <span className="tool-chip__icon">{t.icon}</span>
                    <span className="tool-chip__name">{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── EDUCATION ─────────────────────────────────────────────
function Education() {
  return (
    <section className="section section--alt" id="education">
      <div className="container">
        <SectionHeader label="Background" title="Education" />
        <div className="edu-list">
          {education.map((e, i) => (
            <Reveal key={e.id} delay={i * 0.1}>
              <div className="edu-card">
                <div className="edu-card__accent" />
                <div>
                  <h3 className="edu-card__degree">{e.degree}</h3>
                  <p className="edu-card__school">{e.school}</p>
                  <span className="edu-card__period">{e.period}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ───────────────────────────────────────────────
function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeader label="Let's Connect" title="Contact" />
        <Reveal>
          <div className="contact-layout">
            <div className="contact-info">
              <p className="contact-intro">
                Open to freelance projects, full-time design roles, and creative collaborations.
                Let's make something great together.
              </p>
              <div className="contact-items">
                <a href={`mailto:${personalInfo.email}`} className="contact-item">
                  <span className="contact-item__icon">✉</span>
                  <span>{personalInfo.email}</span>
                </a>
                <a href={`tel:${personalInfo.phone}`} className="contact-item">
                  <span className="contact-item__icon">☎</span>
                  <span>{personalInfo.phone}</span>
                </a>
                <div className="contact-item">
                  <span className="contact-item__icon">📍</span>
                  <span>{personalInfo.location}</span>
                </div>
              </div>
              <div className="social-row">
                {Object.entries(personalInfo.socials).map(([platform, url]) => (
                  <a key={platform} href={url} className="social-link" target="_blank" rel="noreferrer">
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FOOTER ────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Jonathan C. Cervantes · Designed & Built with React</p>
    </footer>
  );
}

// ─── ROOT ──────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
