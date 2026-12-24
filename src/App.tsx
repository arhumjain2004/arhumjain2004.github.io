import { useRef, useState } from "react";
import {
  Maximize2,
  X,
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Mail,
  GraduationCap,
  CodeXml,
  CalendarDays,
  BriefcaseBusiness,
  BookOpen,
  FileText,
  Download,
  Plus,
  MapPin,
  GitFork,
  FileSearch,
  Headphones,
  Network,
  Layers,
  Award,
  BadgeCheck,
  Copy,
  Check,
  type LucideIcon,
} from "lucide-react";
import Skills from "./Skills";
import Header from "./Header";
import { Counter, Illustration, useEntrance } from "./Effects";
import type { ProjectImage } from "./data";
import {
  profile as p,
  experience,
  projects,
  skills,
  achievements,
} from "./data";

function Socials() {
  return (
    <div className="socials flex flex-wrap">
      {Object.entries(p.links).map(([name, url]) => (
        <a key={name} href={url}>
          {name}
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}
function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex gap-2 flex-wrap">
      {items.map((item) => (
        <li className="tag" key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="blockSection">
      <div className="wrap">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
function Hero() {
  const hero = useEntrance(".heroCopy > *");
  return (
    <section id="home" className="wrap">
      <div className="hero">
        <div className="heroCopy" ref={hero}>
          <p className="availability">
            <span />
            Open to internships &amp; entry-level roles
          </p>
          <h1>
            {p.name}
            <span>.</span>
          </h1>
          <p className="role">
            {p.role} <span>|</span> {p.focus}
          </p>
          <p className="intro">{p.intro}</p>
          <div className="heroActions flex flex-wrap gap-3">
            <a className="btn primary" href="#projects">
              View Projects <ArrowDown />
            </a>
            <a className="btn" href="#contact">
              <Mail />
              Contact Me
            </a>
            {__RESUME__ && (
              <a
                className="btn resumeDownload"
                href={__RESUME__}
                download="Arhum_Jain_Resume.pdf"
              >
                <Download aria-hidden="true" />
                Download Resume
              </a>
            )}
          </div>
          <Socials />
        </div>
        <Illustration />
      </div>
    </section>
  );
}
function About() {
  const highlights = useEntrance(".stats > div", true);
  const stats: [LucideIcon, number | string, string, string][] = [
    [GraduationCap, p.cgpa, "/10", "CGPA"],
    [CodeXml, p.solved, "", "DSA problems solved"],
    [CalendarDays, p.year, "", "Graduation"],
    [Layers, projects.length, "", "Featured projects"],
  ];

  return (
    <Section id="about" title="About Me">
      <div className="space-y-3">
        {p.about.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <div className="stats" ref={highlights}>
        {stats.map(([Icon, value, suffix, label]) => (
          <div key={label}>
            <Icon />
            <div>
              <strong>
                <Counter value={value} />
                <small>{suffix}</small>
              </strong>
              <p>{label}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map(
        ({ company, role, dates, summary, emphasis, text, training, tags }) => (
          <article key={company} className="job">
            <div className="marker">
              {training ? <BookOpen /> : <BriefcaseBusiness />}
            </div>
            <div>
              <div className="flex justify-between flex-wrap gap-2 items-center">
                <p className="category">{company}</p>
                <p className="text-sm">{dates}</p>
              </div>
              <h3>{role}</h3>
              <p className="font-semibold">{summary}</p>
              <p className="mt-3">
                {emphasis && <strong>{emphasis}</strong>}
                {text}
              </p>
              <div className="mt-4">
                <Tags items={tags} />
              </div>
            </div>
          </article>
        ),
      )}
    </Section>
  );
}
function ProjectPreview({
  image,
  title,
  label = "screenshot",
}: {
  image: ProjectImage;
  title: string;
  label?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <button
        className="preview"
        aria-label={"Enlarge " + title + " " + label}
        aria-haspopup="dialog"
        onClick={() => {
          setExpanded(true);
          dialog.current?.showModal();
        }}
      >
        <img {...image} loading="lazy" decoding="async" />
        <span>
          <Maximize2 size={16} />
        </span>
      </button>
      <dialog
        className="viewer"
        ref={dialog}
        aria-label={title + " " + label}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="flex items-center justify-between px-3">
          <strong>{title}</strong>
          <button
            className="icon"
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {expanded && <img {...image} />}
      </dialog>
    </>
  );
}
const projectIcons: Record<string, LucideIcon> = {
  "DocMind-AI": FileSearch,
  "Beatflow-fullstack": Headphones,
  "EC-FGM-FRAT-Fake-News-Detection": Network,
};
function Projects() {
  return (
    <Section id="projects" title="Featured Projects">
      <div className="showcase">
        {projects.map((project) => {
          const Icon = projectIcons[project.repo] || Layers;
          return (
            <article className="card project" key={project.repo}>
              {project.image && (
                <ProjectPreview
                  image={project.image}
                  title={project.title}
                  label={project.previewLabel}
                />
              )}
              <div className="pitch">
                <p className="category flex items-center gap-3">
                  <Icon className="marker" />
                  {project.category}
                </p>
                <h3>
                  {project.title}
                  {project.subtitle && <span>{project.subtitle}</span>}
                </h3>
                <p>{project.description}</p>
                {project.status && (
                  <p className="researchStatus">
                    <FileText size={20} />
                    {project.status}
                  </p>
                )}
              </div>
              <div className="features">
                <Tags items={project.stack} />
                <details>
                  <summary>
                    Technical details <Plus size={17} />
                  </summary>
                  <ul className="points">
                    {project.details.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </details>
                <div className="flex flex-wrap gap-2">
                  <a
                    className="btn small"
                    href={p.links.GitHub + "/" + project.repo}
                    aria-label={project.title + " on GitHub"}
                  >
                    <GitFork />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
function ContactActions() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(p.email);
      setMessage("Email copied");
    } catch {
      setMessage("Copy unavailable. Select the email address to copy it.");
    }
  }
  return (
    <>
      <div className="contactActions flex flex-wrap gap-3 mt-6">
        <a className="btn primary" href={"mailto:" + p.email}>
          <Mail />
          {p.email}
        </a>
        <button
          className="btn copyButton"
          onClick={copy}
          aria-label="Copy email address"
          title="Copy email address"
        >
          {message === "Email copied" ? <Check /> : <Copy />}
          <span className="copyLabel">Copy</span>
        </button>
        {__RESUME__ && (
          <a className="btn" href={__RESUME__} download>
            <Download />
            Download Resume
          </a>
        )}
      </div>
      <span className="copyStatus" role="status">
        {message}
      </span>
    </>
  );
}
export default function App() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Section id="skills" title="My Tech Stack">
          <Skills items={skills} />
        </Section>
        <Section id="education" title="Education">
          <div className="card education">
            <GraduationCap className="marker" />
            <div>
              <p className="category">
                {p.start}–{p.year}
              </p>
              <h3>{p.college}</h3>
              <p>{p.degree}</p>
            </div>
            <div className="grade">
              CGPA
              <strong>
                {p.cgpa}
                <small>/10</small>
              </strong>
            </div>
          </div>
        </Section>
        <Section id="achievements" title="Certifications and Achievements">
          <div className="awards">
            {achievements.map(([name, by, url], i) => {
              const Icon = [CodeXml, BadgeCheck, Award][i] || Award;
              return (
                <div key={name} className="award card">
                  <Icon className="marker" />
                  <h3>{name}</h3>
                  {url ? (
                    <a href={url}>
                      {by} <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <p>{by}</p>
                  )}
                </div>
              );
            })}
          </div>
        </Section>
        <Section id="contact" title="Let's Connect">
          <p>
            I'm looking for software engineering internships and entry-level
            roles in full-stack development, backend engineering, and AI
            applications.
          </p>
          <ContactActions />
          <Socials />
        </Section>
      </main>
      <footer>
        <div className="wrap flex flex-wrap items-center justify-between gap-4">
          <a href={p.url}>
            © {new Date().getFullYear()} {p.name}
          </a>
          <span className="flex items-center gap-2">
            <MapPin size={16} />
            {p.location}
          </span>
          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </footer>
    </>
  );
}
