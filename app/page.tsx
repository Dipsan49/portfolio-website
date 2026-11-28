"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  GitBranch,
  Layers,
  Search,
  BookOpen,
  ListChecks,
  Plus,
  Minus,
  Github,
  Linkedin,
  GraduationCap,
  Mail,
  Menu,
  X,
  ArrowRight,
  Check,
  Copy,
  Sparkles,
  Workflow,
  MapPin,
} from "lucide-react";
import {
  experiences,
  volunteerExperiences,
  projects,
  skills,
  certifications,
} from "@/lib/portfolio";

const links = [
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Toolkit", "skills"],
  ["Education", "education"],
  ["Volunteering", "volunteering"],
];

const experienceGroups = experiences.reduce<
  { company: string; location: string; roles: (typeof experiences)[number][] }[]
>((groups, experience) => {
  const group = groups.find((item) => item.company === experience.company);
  if (group) group.roles.push(experience);
  else
    groups.push({
      company: experience.company,
      location: experience.location,
      roles: [experience],
    });
  return groups;
}, []);

function SectionHeading({ title }: { title: string }) {
  return <h2 className="section-title">{title}</h2>;
}

function ResponsibilityList({ items }: { items: string[] }) {
  return (
    <ul className="responsibility-list">
      {items.map((item) => (
        <li key={item}>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const traceSteps = [
  { label: "Complaint intake", Icon: Layers },
  { label: "Account investigation", Icon: Search },
  { label: "Policy retrieval", Icon: BookOpen },
  { label: "Final decision", Icon: ListChecks },
];

function FeaturedTrace() {
  const project = projects.find((item) => item.traceHref);
  if (!project) return null;
  return (
    <aside className="featured-trace" aria-label="Featured project">
      <div className="trace-heading"><GitBranch size={16} /> Featured project</div>
      <h2>{project.title}</h2>
      <ol className="trace-tree">
        {traceSteps.map(({ label, Icon }) => <li key={label}><Icon size={15} aria-hidden="true" />{label}</li>)}
      </ol>
      <a href={project.traceHref} target="_blank" rel="noopener noreferrer">
        Explore the LangSmith trace <ArrowUpRight size={16} />
      </a>
    </aside>
  );
}

function ProjectVisual({ index, traceHref }: { index: number; traceHref?: string }) {
  if (index === 0)
    return (
      <div className="project-visual tone-visual" aria-hidden="true">
        <div className="tone-sheet">
          <p>
            Email tone
            <br />
            <em>Polisher</em>
          </p>
          <div className="tone-options">
            <span>Formal</span>
            <span className="selected">
              Professional <Check size={11} />
            </span>
            <span>Assertive</span>
          </div>
          <div className="tone-transform">
            <span>Draft</span>
            <ArrowRight size={17} />
            <span>
              Polished <Sparkles size={12} />
            </span>
          </div>
        </div>
      </div>
    );
  if (index === 1)
    return (
      <div className="project-visual cluster-visual" aria-hidden="true">
        <div className="scatter">
          {Array.from({ length: 42 }, (_, i) => (
            <i
              key={i}
              style={{
                left: `${15 + ((i * 31) % 70)}%`,
                bottom: `${12 + ((i * 17) % 73)}%`,
                background:
                  i % 3 === 0 ? "#d6ee98" : i % 3 === 1 ? "#ad9cde" : "#e6a47b",
              }}
            />
          ))}
          <span className="cluster-callout">
            Customer clusters
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    );
  return (
    <a
      className="project-visual trace-visual"
      href={traceHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View the four-agent complaint trace in LangSmith (opens in a new tab)"
    >
      <div className="trace-orbits" aria-hidden="true">
        <div />
        <div />
        <Workflow size={52} strokeWidth={1} />
      </div>
      <div className="trace-caption">
        View the
        <br />
        <em>LangSmith trace</em> <ArrowUpRight size={18} />
      </div>
    </a>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("dipsanbhattarai7@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = "mailto:dipsanbhattarai7@gmail.com";
    }
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          event.currentTarget.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
        }
      }}>
        <a href="#" className="wordmark" aria-label="Dipsan Bhattarai home">
          <span className="monogram" aria-hidden="true">db</span> Dipsan Bhattarai
        </a>
        <nav
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          id="main-nav"
          aria-label="Main navigation"
        >
          {links.map(([name, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {name}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="profile-name">
          <div className="hero-copy">
            <div className="hero-meta"><span>AI Engineer</span><span>Melbourne, Australia</span></div>
            <h1 id="profile-name">Dipsan<br />Bhattarai</h1>
            <p>I build AI systems for retrieval, language modelling and multi-agent workflows. At PowerPlus Energy, I’m building an assistant that helps people navigate a 1,000-page battery installation manual.</p>
            <div className="hero-actions">
              <a href="#experience" className="primary-action">View experience <ArrowDown size={16} /></a>
              <a href="https://linkedin.com/in/dipsanbhattarai" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <FeaturedTrace />
        </section>
        <section id="experience" className="experience-section">
          <div className="wrap section">
            <SectionHeading title="Professional experience" />
            <div className="experience-list">
              {experienceGroups.map((group, i) => (
                <details
                  className="experience-row"
                  key={group.company}
                  open={i === 0}
                >
                  <summary>
                    <div className="experience-company">
                      <h3>{group.company}</h3>
                      <span>
                        {group.roles.length === 1
                          ? group.roles[0].title
                          : `${group.roles.length} roles`}
                      </span>
                    </div>
                    <span className="experience-period">
                      {group.roles.length === 1
                        ? group.roles[0].period
                        : `${group.roles[group.roles.length - 1].period.split(" – ")[0]} – ${group.roles[0].period.split(" – ")[1]}`}
                    </span>
                    <span className="expand-icon">
                      <Plus className="plus" size={20} />
                      <Minus className="minus" size={20} />
                    </span>
                  </summary>
                  <div className="experience-body">
                    <span className="location">
                      <MapPin size={13} />
                      {group.location}
                    </span>
                    {group.roles.map((role) => (
                      <div
                        className={
                          group.roles.length > 1 ? "company-role" : undefined
                        }
                        key={role.title}
                      >
                        {group.roles.length > 1 && (
                          <div className="company-role-heading">
                            <h4>{role.title}</h4>
                            <span>{role.period}</span>
                          </div>
                        )}
                        <ResponsibilityList items={role.highlights} />
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="projects" className="section wrap">
          <SectionHeading title="Selected projects" />
          <div className="project-grid">
            {projects.map((project, i) => (
              <article key={project.title} className="project-card">
                <ProjectVisual index={i} traceHref={project.traceHref} />
                <div className="project-info">
                  <h3>
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.title}
                        <ArrowUpRight size={23} />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <details className="project-details">
                    <summary>
                      Inside the project <Plus size={14} />
                    </summary>
                    <ResponsibilityList items={project.highlights} />
                  </details>
                </div>
              </article>
            ))}
          </div>
          <a
            className="text-link"
            href="https://github.com/Dipsan49"
            target="_blank"
            rel="noopener noreferrer"
          >
            More on GitHub <ArrowUpRight size={16} />
          </a>
        </section>
        <section id="skills" className="toolkit-section">
          <div className="wrap section">
            <SectionHeading title="Technical toolkit" />
            <div className="skills-grid">
              {Object.entries(skills).map(([name, items]) => (
                <div className="skill-group" key={name}>
                  <h3>{name}</h3>
                  <p>
                    {items.map((item, j) => (
                      <span key={item}>
                        {item}
                        {j < items.length - 1 && <b> / </b>}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
            <details className="training-details">
              <summary>
                <span>
                  {certifications.length} certifications & training courses
                </span>
                <span>
                  <Plus size={18} />
                </span>
              </summary>
              <ul>
                {certifications.map((cert) => (
                  <li key={cert}>
                    <Check size={15} />
                    {cert}
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </section>
        <section id="education" className="section wrap">
          <SectionHeading title="Education & learning" />
          <div className="education-grid">
            <article>
              <span className="eyebrow">EXPECTED COMPLETION · MAY 2027</span>
              <h3>
                Master of Applied
                <br />
                Artificial Intelligence <span>(Professional)</span>
              </h3>
              <p className="school">
                Deakin University
              </p>
              <span className="location">Waurn Ponds, Geelong, VIC</span>
              <p className="coursework">
                Machine Learning · Deep Learning · Engineering AI Solutions ·
                Natural Language Processing · Human-Aligned AI
              </p>
            </article>
            <article>
              <span className="eyebrow">AUG 2020 — AUG 2024</span>
              <h3>
                Bachelor of Technology
                <br />
                Computer Science and Engineering
              </h3>
              <p className="school">
                Vellore Institute of Technology
              </p>
              <span className="location">Vellore, India · CGPA 8.45 / 10</span>
              <p className="coursework">
                Data Structures & Algorithms · Artificial Intelligence ·
                Software Engineering · Operating Systems · Database Management
                Systems · Cloud Computing
              </p>
            </article>
          </div>
          <details className="memberships">
            <summary>
              Professional memberships <Plus size={17} />
            </summary>
            <ul>
              <li>
                Nepal Engineering Council — General Registered Engineer · Oct
                2024 – Present
              </li>
              <li>Deakin University Student Association (DUSA)</li>
              <li>Deakin Data Science Club</li>
              <li>Google Developer Group (GDG) Melbourne</li>
            </ul>
          </details>
        </section>
        <section id="volunteering" className="volunteer-section">
          <div className="wrap section">
            <SectionHeading title="Volunteering & community" />
            <div className="volunteer-grid">
              {volunteerExperiences.map((exp) => (
                <article key={exp.company}>
                  <span className="eyebrow">{exp.period}</span>
                  <h3>{exp.company}</h3>
                  <p className="volunteer-role">{exp.title}</p>
                  <span className="location">{exp.location}</span>
                  <ResponsibilityList items={exp.highlights} />
                </article>
              ))}
            </div>
            <details className="memberships">
              <summary>
                Earlier community involvement <Plus size={17} />
              </summary>
              <ul>
                <li>COVID-19 Awareness Campaign — VIT University (2020)</li>
                <li>SET Exhibition Volunteer — Bhaktapur, Nepal (2019)</li>
                <li>Kathmandu World Debates Event Volunteer (2019)</li>
              </ul>
            </details>
          </div>
        </section>
        <section id="contact" className="contact-section">
          <div className="wrap">
            <h2>Contact</h2>
            <div className="contact-bottom">
              <div className="email-row">
                <a href="mailto:dipsanbhattarai7@gmail.com">
                  dipsanbhattarai7@gmail.com
                </a>
                <button
                  onClick={copyEmail}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                </button>
                <span role="status" className="copy-status">
                  {copied ? "Copied!" : ""}
                </span>
              </div>
              <a href="tel:+61422641487" className="phone-link">
                +61 422 641 487 <ArrowUpRight size={15} />
              </a>
              <div className="social-links">
                <a
                  href="https://github.com/Dipsan49"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/dipsanbhattarai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://scholar.google.com/citations?user=5qgtChEAAAAJ&hl=en&inst=7790070097503134188"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Scholar"
                  title="Google Scholar"
                >
                  <GraduationCap size={20} />
                </a>
                <a href="mailto:dipsanbhattarai7@gmail.com" aria-label="Email">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer wrap">
        <a className="wordmark" href="#">
          <span className="monogram" aria-hidden="true">db</span> Dipsan Bhattarai
        </a>
        <span>© {new Date().getFullYear()} Dipsan Bhattarai</span>
        <a href="#">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
    </>
  );
}
