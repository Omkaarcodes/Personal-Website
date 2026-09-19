import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X
} from "lucide-react";
import { navItems, site } from "./content";

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function useTheme() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return [dark, setDark];
}

function Media({ item, className = "", eager = false }) {
  const label = item.caption || item.alt || "MEDIA";
  if (!item.src) {
    return (
      <div className={`placeholder ${className}`} role="img" aria-label={`${label} placeholder`}>
        <span>{`PHOTO: ${label}`}</span>
      </div>
    );
  }

  if (item.type === "video") {
    return (
      <video
        className={`w-full h-full object-cover ${className}`}
        src={item.src}
        controls
        preload="metadata"
        playsInline
        aria-label={item.alt}
      />
    );
  }

  return (
    <img
      className={`w-full h-full object-cover ${className}`}
      src={item.src}
      alt={item.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

function LinkButton({ href, children, icon: Icon = ArrowUpRight, disabled = false }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
        disabled ? "pointer-events-none opacity-40" : "hover:text-[var(--accent)]"
      }`}
    >
      {children}
      <Icon size={15} aria-hidden="true" />
    </a>
  );
}

function SectionHeading({ index, eyebrow, title, copy }) {
  return (
    <div className="grid gap-4 md:grid-cols-[120px_1fr] md:items-start mb-12">
      <span className="mono text-xs text-[var(--muted)]">{index} / {eyebrow}</span>
      <div>
        <h2 className="display text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h2>
        {copy && <p className="mt-4 max-w-2xl text-[var(--muted)] leading-7">{copy}</p>}
      </div>
    </div>
  );
}

function Stat({ stat }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setShown(stat.value);
        observer.disconnect();
        return;
      }
      const start = performance.now();
      const duration = 900;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setShown(Math.round(stat.value * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [stat.value]);

  return (
    <div ref={ref} className="border-t border-[var(--line)] pt-5">
      <div className="display text-3xl sm:text-4xl font-semibold tracking-tight">
        {shown.toLocaleString()}{stat.suffix}
      </div>
      <div className="mono mt-2 text-[11px] uppercase tracking-[.08em] text-[var(--muted)]">
        {stat.label}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  const heroMedia = project.media[0];
  return (
    <article className="reveal group border border-[var(--line)] bg-[var(--surface)] transition-transform duration-300 hover:-translate-y-1">
      <button
        onClick={() => onOpen(project)}
        className="block w-full text-left"
        aria-label={`Open details for ${project.title}`}
      >
        <div className="aspect-[16/9] media-frame">
          <Media item={heroMedia} className="transition-transform duration-500 group-hover:scale-[1.025]" />
          <div className="absolute left-4 top-4 mono text-[10px] uppercase tracking-[.1em] bg-[var(--surface)]/90 px-2 py-1 border border-[var(--line)]">
            {project.kicker}
          </div>
        </div>
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs mono text-[var(--muted)]">
            <span>{project.date}</span>
            <span aria-hidden="true">·</span>
            <span>{project.tech.join(" · ")}</span>
          </div>
          <h3 className="display mt-4 text-2xl font-semibold leading-tight">{project.title}</h3>
          <p className="mt-3 text-[var(--muted)] leading-6">{project.summary}</p>
          <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
            View project <ChevronRight size={16} aria-hidden="true" />
          </div>
        </div>
      </button>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 p-3 sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="modal-scroll mx-auto flex h-full max-w-5xl flex-col overflow-y-auto border border-[var(--line)] bg-[var(--bg)]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--line)] bg-[var(--bg)]/95 px-5 py-4 backdrop-blur">
          <span className="mono text-[11px] uppercase tracking-[.1em] text-[var(--muted)]">{project.kicker}</span>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-[var(--code-bg)]" aria-label="Close project details">
            <X size={20} />
          </button>
        </div>
        <div className="p-5 sm:p-10">
          <div className="max-w-3xl">
            <div className="mono text-xs text-[var(--muted)]">{project.date}</div>
            <h2 id="project-modal-title" className="display mt-3 text-3xl sm:text-5xl font-semibold tracking-tight">{project.title}</h2>
            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tag) => (
                <span key={tag} className="rounded-full border border-[var(--line)] px-3 py-1 mono text-[10px] text-[var(--muted)]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {project.media.map((item, index) => (
              <figure key={`${project.id}-${index}`} className="media-frame overflow-hidden">
                <div className="aspect-[16/10]">
                  <Media item={item} />
                </div>
                <figcaption className="border-t border-[var(--line)] px-3 py-2 mono text-[10px] text-[var(--muted)]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-start border-t border-[var(--line)] pt-8">
            <ul className="space-y-4">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 leading-7 text-[var(--muted)]">
                  <span className="mono mt-1 text-xs text-[var(--accent)]">→</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-5 md:justify-end">
              <LinkButton href={project.links.github} icon={Github}>GitHub</LinkButton>
              <LinkButton href={project.links.live} icon={ExternalLink}>Live demo</LinkButton>
              <LinkButton href={project.links.paper}>Paper / poster</LinkButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  useReveal();
  const [dark, setDark] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const closeMenu = () => setMenuOpen(false);
  const currentYear = new Date().getFullYear();

  const nav = useMemo(() => navItems, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="fixed top-0 z-50 w-full border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur-xl">
        <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary navigation">
          <a href="#top" className="display font-semibold tracking-tight" onClick={closeMenu}>
            OS<span className="text-[var(--accent)]">.</span>
          </a>

          <div className="hidden items-center gap-6 md:flex">
            {nav.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="mono text-[10px] uppercase tracking-[.08em] text-[var(--muted)] hover:text-[var(--text)]">
                {item.label}
              </a>
            ))}
            <button
              onClick={() => setDark(!dark)}
              className="rounded-full border border-[var(--line)] p-2 hover:bg-[var(--code-bg)]"
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setDark(!dark)}
              className="rounded-full border border-[var(--line)] p-2"
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-full border border-[var(--line)] p-2"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="border-t border-[var(--line)] bg-[var(--bg)] md:hidden">
            <div className="container-page flex flex-col py-3">
              {nav.map((item) => (
                <a key={item.id} href={`#${item.id}`} onClick={closeMenu} className="border-b border-[var(--line)] py-4 mono text-xs uppercase tracking-[.08em]">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="relative min-h-[720px] overflow-hidden border-b border-[var(--line)] pt-16">
          {site.media.heroBackground && (
            <div className="absolute inset-0 -z-10 opacity-20">
              <Media item={{ type: site.media.heroBackground.endsWith(".mp4") ? "video" : "image", src: site.media.heroBackground, alt: "Hero background media" }} />
            </div>
          )}
          <div className="grid-paper absolute inset-0 -z-20 opacity-70" />
          <div className="container-page grid min-h-[650px] items-center gap-12 py-20 lg:grid-cols-[1fr_360px]">
            <div className="reveal">
              <div className="mono mb-6 text-[11px] uppercase tracking-[.12em] text-[var(--accent)]">{site.eyebrow}</div>
              <h1 className="display max-w-4xl text-5xl font-semibold leading-[.96] tracking-[-.04em] sm:text-7xl lg:text-[6.5rem]">
                {site.name}
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-8 text-[var(--muted)] sm:text-2xl">{site.tagline}</p>
              <div className="mt-5 mono text-xs uppercase tracking-[.08em] text-[var(--muted)]">{site.locations}</div>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 bg-[var(--text)] px-5 py-3 text-sm font-semibold text-[var(--bg)] hover:opacity-85">
                  Projects <ArrowDown size={15} />
                </a>
                {site.resume && (
                  <a href={site.resume} download className="inline-flex items-center gap-2 border border-[var(--line)] px-5 py-3 text-sm font-semibold hover:bg-[var(--surface)]">
                    Resume <ArrowUpRight size={15} />
                  </a>
                )}
                <a href="#contact" className="inline-flex items-center gap-2 border border-[var(--line)] px-5 py-3 text-sm font-semibold hover:bg-[var(--surface)]">
                  Contact <Mail size={15} />
                </a>
              </div>
            </div>
            <div className="reveal">
              <div className="aspect-[4/5] media-frame">
                <Media item={{ type: "image", src: site.media.headshot, alt: "Portrait of Omkaar Sampigeadi", caption: "HEADSHOT: add a portrait" }} eager />
              </div>
              <div className="mt-3 mono text-[10px] uppercase tracking-[.1em] text-[var(--muted)]">
                // engineering · systems · learning
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container-page">
            <SectionHeading index="01" eyebrow="ABOUT" title="Build, measure, iterate." copy="A short overview of the work and the systems behind it." />
            <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
              <div className="prose-lite reveal text-lg leading-8 text-[var(--muted)]">
                {site.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
                <div className="mt-9">
                  <div className="mono mb-4 text-[10px] uppercase tracking-[.1em] text-[var(--muted)]">Currently</div>
                  <ul className="space-y-3">
                    {site.about.currently.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-[var(--text)]">
                        <span className="text-[var(--accent)]">•</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="reveal">
                <div className="aspect-[4/3] media-frame">
                  <Media item={{ type: "image", src: site.media.secondaryPhoto, alt: "Omkaar working on an engineering project", caption: "SECONDARY PHOTO: engineering work" }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section border-y border-[var(--line)] bg-[var(--surface)]">
          <div className="container-page">
            <SectionHeading index="02" eyebrow="PROJECTS" title="Systems with something to test." copy="Three projects spanning web development, robotics research, numerical simulation, and inference." />
            <div className="grid gap-6 lg:grid-cols-3">
              {site.projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={setActiveProject} />)}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container-page">
            <SectionHeading index="03" eyebrow="EXPERIENCE" title="Engineering under constraints." />
            <div className="space-y-16">
              {site.experience.map((exp) => (
                <article key={exp.organization} className="reveal grid gap-8 lg:grid-cols-[180px_1fr]">
                  <div className="mono text-xs text-[var(--muted)]">{exp.dates}</div>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <div>
                        <h3 className="display text-2xl font-semibold">{exp.role}</h3>
                        <p className="mt-1 text-[var(--muted)]">{exp.organization}</p>
                      </div>
                      <span className="mono text-[10px] uppercase tracking-[.08em] text-[var(--muted)]">{exp.location}</span>
                    </div>
                    <ul className="mt-7 max-w-4xl space-y-4">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 leading-7 text-[var(--muted)]">
                          <span className="mono mt-1 text-xs text-[var(--accent)]">→</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {exp.media.map((item, i) => (
                        <figure key={`${exp.organization}-${i}`} className="media-frame aspect-[4/3]">
                          <Media item={item} />
                        </figure>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="outreach" className="section border-y border-[var(--line)] bg-[var(--surface)]">
          <div className="container-page">
            <SectionHeading index="04" eyebrow="OUTREACH & IMPACT" title="Engineering is also something to teach." copy="Hands-on instruction through robotics events and an Arduino program." />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {site.outreach.stats.map((stat) => <Stat key={stat.label} stat={stat} />)}
            </div>
            <div className="mt-12 grid grid-cols-2 gap-2 md:grid-cols-3">
              {site.outreach.media.map((item, index) => (
                <figure key={item.caption} className={`reveal media-frame ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
                  <div className={`aspect-[4/3] ${index === 0 ? "md:aspect-square" : ""}`}>
                    <Media item={{ type: "image", ...item }} />
                  </div>
                  <figcaption className="border-t border-[var(--line)] px-3 py-2 mono text-[9px] uppercase tracking-[.06em] text-[var(--muted)]">{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container-page">
            <SectionHeading index="05" eyebrow="SKILLS" title="Tools, not scorecards." />
            <div className="grid gap-10 md:grid-cols-2">
              {site.skills.map((group) => (
                <div key={group.group} className="reveal border-t border-[var(--line)] pt-5">
                  <h3 className="mono text-xs uppercase tracking-[.08em] text-[var(--muted)]">{group.group}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="border border-[var(--line)] px-3 py-2 text-sm bg-[var(--surface)]">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section border-y border-[var(--line)] bg-[var(--surface)]">
          <div className="container-page">
            <SectionHeading index="06" eyebrow="EDUCATION" title="Georgia Tech." />
            <div className="reveal grid gap-7 border border-[var(--line)] p-6 sm:grid-cols-[96px_1fr] sm:p-8">
              <div className="aspect-square media-frame">
                <Media item={{ type: "image", src: site.education.logo, alt: "Georgia Institute of Technology logo", caption: "EDUCATION LOGO: Georgia Tech" }} />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="display text-2xl font-semibold">{site.education.school}</h3>
                <p className="mt-2">{site.education.degree}</p>
                <p className="mt-1 text-[var(--muted)]">{site.education.honors}</p>
                <div className="mt-5 flex flex-wrap gap-4 mono text-[10px] uppercase tracking-[.08em] text-[var(--muted)]">
                  <span>{site.education.location}</span>
                  <span>{site.education.expected}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container-page">
            <SectionHeading index="07" eyebrow="CONTACT" title="Have a project, question, or idea?" copy="Email is the simplest way to reach me. No contact form, no backend." />
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <a href={`mailto:${site.email}`} className="display break-all text-3xl sm:text-5xl font-semibold tracking-tight hover:text-[var(--accent)]">
                {site.email}
              </a>
              <div className="flex flex-wrap gap-5">
                <LinkButton href={site.linkedin} icon={Linkedin}>LinkedIn</LinkButton>
                <LinkButton href={site.github} icon={Github}>GitHub</LinkButton>
                {site.resume && <a href={site.resume} download className="inline-flex items-center gap-2 text-sm font-semibold hover:text-[var(--accent)]">Resume <ArrowUpRight size={15} /></a>}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)]">
        <div className="container-page flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="mono text-[10px] uppercase tracking-[.08em] text-[var(--muted)]">
            © {currentYear} {site.name}
          </div>
          <div className="mono text-[10px] uppercase tracking-[.08em] text-[var(--muted)]">Built with React and Tailwind</div>
          <a href="#top" className="inline-flex items-center gap-2 text-xs font-semibold hover:text-[var(--accent)]">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </footer>

      {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
    </div>
  );
}

export default App;
