import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  MapPin,
  Code2,
  BriefcaseBusiness,
  Globe,
  Sun,
  Moon,
  Plus,
} from "lucide-react";

const list = (value) => (Array.isArray(value) ? value.filter(Boolean) : []);
const lines = (value) =>
  Array.isArray(value) ? value : [value].filter(Boolean);
const number = (index) => String(index + 1).padStart(2, "0");

// Resume links may arrive without a protocol. Only web and email links are navigable.
function webLink(value) {
  if (typeof value !== "string" || !value.trim()) return undefined;
  const url = value.trim();
  if (/^(https?:\/\/|mailto:)/i.test(url)) return url;
  if (!/^[a-z][a-z\d+.-]*:/i.test(url) && !url.startsWith("//"))
    return "https://" + url;
  return undefined;
}

function SocialLinks({ info }) {
  return (
    <div className="pf-socials">
      {[
        [info.github, Code2, "GitHub"],
        [info.linkedin, BriefcaseBusiness, "LinkedIn"],
        [info.website, Globe, "Website"],
      ].map(
        ([url, Icon, label]) =>
          webLink(url) && (
            <a
              key={label}
              href={webLink(url)}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
            >
              <Icon size={17} />
            </a>
          ),
      )}
    </div>
  );
}

function ProjectCover({ project, index }) {
  return (
    <div className={"pf-cover pf-cover-" + (index % 4)}>
      {webLink(project.image) ? (
        <img
          src={webLink(project.image)}
          alt={project.name || "Project"}
          loading="lazy"
        />
      ) : (
        <>
          <div className="pf-cover-orbit" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="pf-cover-type" aria-hidden="true">
            {project.name || "Project"}
          </div>
          <span className="pf-cover-caption">
            {list(project.technologies).slice(0, 2).join(" / ") ||
              "Selected project"}
          </span>
          <span className="pf-cover-number" aria-hidden="true">
            {number(index)}
          </span>
        </>
      )}
    </div>
  );
}

function Projects({ projects, journal }) {
  if (!projects.length) return null;
  return (
    <section id="work" className="pf-section pf-work">
      <div className="pf-section-heading">
        <div>
          <span className="pf-kicker">Selected projects</span>
          <h2>{journal ? "Things I’ve built." : "A selection of my work."}</h2>
        </div>
        <span className="pf-count">{number(projects.length - 1)} projects</span>
      </div>
      <div className="pf-project-grid">
        {projects.map((project, index) => {
          const url = webLink(project.link || project.url || project.github);
          const content = (
            <>
              <ProjectCover project={project} index={index} />
              <div className="pf-project-copy">
                <div className="pf-project-title">
                  <h3>{project.name || "Untitled project"}</h3>
                  {url && <ArrowUpRight size={22} />}
                </div>
                <p>{project.description}</p>
                <div className="pf-tags">
                  {list(project.technologies).map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>
              </div>
            </>
          );
          return (
            <article key={project.id || index} className="pf-project">
              {url ? (
                <a
                  className="pf-project-link"
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Experience({ experience, journal }) {
  if (!experience.length) return null;
  return (
    <section id="experience" className="pf-section pf-experience">
      <div className="pf-section-heading">
        <div>
          <span className="pf-kicker">The journey</span>
          <h2>Experience.</h2>
        </div>
      </div>
      <div className="pf-jobs">
        {experience.map((job, index) => {
          const content = (
            <>
              <p className="pf-company">{job.company}</p>
              <ul>
                {lines(job.description).map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </>
          );
          return (
            <div className="pf-job" key={job.id || index}>
              <p className="pf-date">
                {[job.startDate, job.endDate || (job.current ? "Present" : "")]
                  .filter(Boolean)
                  .join(" — ")}
              </p>
              {journal ? (
                <details open={index === 0}>
                  <summary>
                    <h3>{job.position || job.title}</h3>
                    <Plus size={18} />
                  </summary>
                  {content}
                </details>
              ) : (
                <div>
                  <h3>{job.position || job.title}</h3>
                  {content}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Background({ skills, education, certifications }) {
  return (
    <>
      {skills.length > 0 && (
        <section id="skills" className="pf-section pf-skills">
          <div className="pf-section-heading">
            <div>
              <span className="pf-kicker">Tools & expertise</span>
              <h2>My toolkit.</h2>
            </div>
          </div>
          <div className="pf-skill-grid">
            {skills.map((group, index) => (
              <div className="pf-skill-group" key={index}>
                <h3>{typeof group === "string" ? group : group.category}</h3>
                <div className="pf-tags">
                  {list(group.items).map((skill, i) => (
                    <span key={i}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      {(education.length > 0 || certifications.length > 0) && (
        <section id="background" className="pf-section pf-background">
          <div className="pf-section-heading">
            <div>
              <span className="pf-kicker">Learning & credentials</span>
              <h2>Foundations.</h2>
            </div>
          </div>
          <div className="pf-credentials">
            {education.map((item, i) => (
              <article key={item.id || i}>
                <span className="pf-date">
                  {[item.startDate, item.endDate].filter(Boolean).join(" — ")}
                </span>
                <h3>{[item.degree, item.field].filter(Boolean).join(" · ")}</h3>
                <p>{item.institution}</p>
                {item.gpa && <p>GPA {item.gpa}</p>}
              </article>
            ))}
            {certifications.map((item, i) => (
              <article key={item.id || "cert-" + i}>
                <span className="pf-date">{item.date}</span>
                <h3>
                  {webLink(item.link || item.url) ? (
                    <a
                      href={webLink(item.link || item.url)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {item.name}
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    item.name
                  )}
                </h3>
                <p>{item.issuer}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default function Portfolio({ data = {}, variant = "minimalLuxe" }) {
  const [alternate, setAlternate] = useState(false);
  const info = data.personalInfo || {};
  const projects = list(data.projects);
  const experience = list(data.experience);
  const skills = list(data.skills);
  const education = list(data.education);
  const certifications = list(data.certifications);
  const journal = variant === "instrumentMinimal";
  const sidebar = variant === "sidefolio";
  const brutal = variant === "neoBrutal";
  const name = info.name || "Your name";
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  const navigation = (
    <>
      {projects.length > 0 && <a href="#work">Work</a>}
      {experience.length > 0 && <a href="#experience">Experience</a>}
      {skills.length > 0 && <a href="#skills">Expertise</a>}
      {info.email && (
        <a href="#contact">
          Contact <ArrowUpRight size={14} />
        </a>
      )}
    </>
  );
  const contact = info.email
    ? "mailto:" + info.email
    : webLink(info.website || info.linkedin);
  return (
    <div className={"pf pf-" + variant + (alternate ? " pf-alternate" : "")}>
      <div className="pf-layout">
        <header className="pf-header">
          <a href="#home" className="pf-brand" aria-label={name + ", home"}>
            {sidebar ? (
              <>
                <span className="pf-monogram">{initials}</span>
                <span>
                  {name}
                  <small>{info.title || "Portfolio"}</small>
                </span>
              </>
            ) : (
              <>
                {brutal ? initials + "." : name}
                <span className="pf-brand-dot" />
              </>
            )}
          </a>
          {sidebar && (
            <p className="pf-sidebar-intro">
              A collection of work,
              <br />
              ideas, and experience.
            </p>
          )}
          <nav aria-label="Portfolio navigation">{navigation}</nav>
          {journal && (
            <button
              className="pf-theme"
              aria-label={alternate ? "Use dark theme" : "Use light theme"}
              onClick={() => setAlternate(!alternate)}
            >
              {alternate ? <Moon size={17} /> : <Sun size={17} />}
            </button>
          )}
          {sidebar && (
            <div className="pf-sidebar-foot">
              {info.location && (
                <p>
                  <MapPin size={14} />
                  {info.location}
                </p>
              )}
              <SocialLinks info={info} />
              {contact && (
                <a href={contact} className="pf-button">
                  Get in touch <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          )}
        </header>
        <main className="pf-main" id="home">
          <section className="pf-hero">
            <div className="pf-hero-topline">
              <span className="pf-kicker">
                {journal
                  ? "A personal corner of the internet"
                  : brutal
                    ? "Independent portfolio"
                    : "Personal portfolio"}
              </span>
              {!sidebar && info.location && (
                <span className="pf-location">
                  <MapPin size={13} />
                  {info.location}
                </span>
              )}
            </div>
            {journal ? (
              <>
                <div className="pf-journal-intro">
                  <span className="pf-monogram">{initials}</span>
                  <span>Hello, I’m {name}.</span>
                </div>
                <h1>
                  {info.title || "Developer"}
                  <em>with a thoughtful approach.</em>
                </h1>
              </>
            ) : sidebar ? (
              <>
                <p className="pf-greeting">Hello, I’m {name.split(" ")[0]}.</p>
                <h1>
                  {info.title || "A creative professional"}
                  <span className="pf-inline-dot">.</span>
                </h1>
              </>
            ) : brutal ? (
              <>
                <h1>
                  {name}
                  <span>{info.title || "Creative professional"}</span>
                </h1>
                <div className="pf-brutal-stamp" aria-hidden="true">
                  <ArrowUpRight />
                </div>
              </>
            ) : (
              <>
                <p className="pf-greeting">
                  {info.title || "Creative professional"}
                </p>
                <h1>
                  {name}
                  <em>Work, with intention.</em>
                </h1>
              </>
            )}
            {info.summary && <p className="pf-summary">{info.summary}</p>}
            <div className="pf-hero-actions">
              {projects.length > 0 && (
                <a className="pf-button" href="#work">
                  {brutal ? "Explore my work" : "View selected work"}
                  <ArrowDown size={17} />
                </a>
              )}
              {contact && (
                <a className="pf-text-link" href={contact}>
                  Let’s talk <ArrowUpRight size={16} />
                </a>
              )}
              {!sidebar && <SocialLinks info={info} />}
            </div>
            {brutal && skills.length > 0 && (
              <div className="pf-brutal-strip">
                {skills
                  .flatMap((group) =>
                    typeof group === "string" ? [group] : list(group.items),
                  )
                  .slice(0, 6)
                  .map((skill, i) => (
                    <span key={i}>
                      {skill}
                      <Plus size={16} aria-hidden="true" />
                    </span>
                  ))}
              </div>
            )}
          </section>
          <Projects projects={projects} journal={journal} />
          <Experience experience={experience} journal={journal} />
          <Background
            skills={skills}
            education={education}
            certifications={certifications}
          />
          {contact && (
            <section id="contact" className="pf-section pf-contact">
              <span className="pf-kicker">Have something in mind?</span>
              <h2>
                Let’s make
                <br />
                <em>something good.</em>
              </h2>
              <a href={contact} className="pf-contact-link">
                {info.email || "Start a conversation"}
                <ArrowUpRight size={28} />
              </a>
              {info.phone && (
                <a className="pf-phone" href={"tel:" + info.phone}>
                  {info.phone}
                </a>
              )}
            </section>
          )}
          <footer className="pf-footer">
            <span>
              © {new Date().getFullYear()} {name}
            </span>
            <a href="#home">
              Back to top <ArrowRight size={14} />
            </a>
          </footer>
        </main>
      </div>
    </div>
  );
}
