import { useEffect, useRef, useState } from "react";
import Hero3D from "./components/Hero3D";
import PathLab from "./components/PathLab";
import GasLab, { prefetchGasModel } from "./components/GasLab";
import { site, projects, experience, stats, skills, gallery } from "./content";

function useTheme() {
  // Light by default. The moon/sun button switches, and the choice is remembered.
  const [theme, setTheme] = useState(() => {
    try { const s = localStorage.getItem("omkaar-theme"); if (s === "dark" || s === "light") return s; } catch (e) { /* storage unavailable */ }
    return "light";
  });
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("omkaar-theme", next); } catch (e) { /* ignore */ }
  };
  return [theme, toggle];
}

function Nav({ theme, toggle }) {
  return (
    <header className="nav">
      <div className="nav-in">
        <a href="#top" className="brand">omkaar sampigeadi<i aria-hidden="true" /></a>
        <span className="nav-mid">Robotics · Simulation · Systems</span>
        <nav className="nav-links" aria-label="Primary">
          <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <span className="vr" aria-hidden="true" />
          <button className="icon-btn" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Projects({ theme }) {
  const [open, setOpen] = useState("paths");
  return (
    <ul className="acc-list">
      {projects.map((p) => {
        const isOpen = open === p.id;
        return (
          <li key={p.id} className={`acc ${isOpen ? "open" : ""}`}>
            <button className="acc-head" aria-expanded={isOpen} aria-controls={`acc-${p.id}`} onClick={() => setOpen(isOpen ? null : p.id)}>
              <span className="acc-date">{p.dates}</span>
              <span className="acc-title">
                <b>{p.title}</b>
                <small>{p.blurb}</small>
                {p.demo && <em className="demo-tag">Live demo inside</em>}
              </span>
              <span className="acc-x" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <div className="acc-body" id={`acc-${p.id}`} role="region" aria-label={p.title}>
              <div className="acc-clip">
                <div className="acc-inner">
                  <ul className="bullets">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  <div className="notes">
                    {p.hardPart && <div><h4>The hard part</h4><p>{p.hardPart}</p></div>}
                    {p.iteration && <div><h4>What I changed</h4><p>{p.iteration}</p></div>}
                    {p.stayed && <div><h4>What stayed with me</h4><p>{p.stayed}</p></div>}
                  </div>
                  <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                  <div className="links">
                    {p.links.live && <a href={p.links.live} target="_blank" rel="noreferrer">Live site ↗</a>}
                    {p.links.paper && <a href={p.links.paper} target="_blank" rel="noreferrer">Paper ↗</a>}
                    {p.links.github && <a href={p.links.github} target="_blank" rel="noreferrer">Code ↗</a>}
                  </div>
                </div>
                {isOpen && p.demo && (
                  <div className="acc-demo">
                    <p className="demo-label">Try it: a simplified version that runs in your browser</p>
                    {p.demo === "paths" && <PathLab theme={theme} />}
                    {p.demo === "gas" && <GasLab theme={theme} />}
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const isVideo = (g) => g.type === "video" || /\.(mp4|webm|mov)$/i.test(g.src || "");

function Lightbox({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.alt} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <button className="lb-close" onClick={onClose} aria-label="Close image">×</button>
      <figure>
        <img src={item.src} alt={item.alt} />
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
    </div>
  );
}

function MediaGallery() {
  const items = gallery.filter((g) => g.src);
  const [zoom, setZoom] = useState(null);
  const sections = ["Robotics", "Electronics"].map((title) => ({
    title,
    items: items.filter((g) => g.tag === title),
  }));

  if (!items.length) {
    return (
      <div className="media-scroll">
        <div className="media-empty">
          <div className="ghost-grid" aria-hidden="true">
            {["Robots", "Research", "Teaching", "Robots", "Research", "Teaching"].map((t, i) => (
              <div key={i} className="ghost"><span>{i === 3 ? "Video" : "Photo"} · {t}</span></div>
            ))}
          </div>
          <p>
            Photos and videos go here. Drop files into <code>public/media/</code> and list them under
            {" "}<code>gallery</code> in <code>src/content.js</code>. This placeholder disappears as soon as you add one.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="media-scroll" tabIndex={0} role="region" aria-label="Photo and video gallery, scrollable">
        {sections.map(({ title, items: sectionItems }) => sectionItems.length > 0 && (
          <details className="media-section" key={title}>
            <summary>{title}</summary>
            <div className="media-section-content">
              {[...new Set(sectionItems.map((g) => g.subsection || ""))].map((subsection) => {
                const groupItems = sectionItems.filter((g) => (g.subsection || "") === subsection);
                const media = (
                  <div className="masonry">
                    {groupItems.map((g) => (
                      <figure key={g.src}>
                        {isVideo(g) ? (
                          <video src={g.src} controls playsInline preload="metadata" aria-label={g.alt} />
                        ) : (
                          <button className="zoom" onClick={() => setZoom(g)} aria-label={`Enlarge: ${g.alt}`}>
                            <img src={g.src} alt={g.alt} loading="lazy" />
                          </button>
                        )}
                        {g.caption && <figcaption>{g.caption}</figcaption>}
                      </figure>
                    ))}
                  </div>
                );
                return subsection ? (
                  <details className="media-subsection" key={subsection}>
                    <summary>{subsection}</summary>
                    {media}
                  </details>
                ) : (
                  <div className="media-subsection" key="main">{media}</div>
                );
              })}
            </div>
          </details>
        ))}
      </div>
      {zoom && <Lightbox item={zoom} onClose={() => setZoom(null)} />}
    </>
  );
}

function Work({ theme }) {
  const [tab, setTab] = useState("projects");
  const secRef = useRef(null);
  const mediaCount = gallery.filter((g) => g.src).length;
  // Start building the gas model in the background once this section is near the viewport.
  useEffect(() => {
    const el = secRef.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { prefetchGasModel(); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id="work" className="section alt" ref={secRef}>
      <div className="wrap">
        <header className="sec-head">
          <p className="kicker">The work</p>
          <h2>What I’ve built.</h2>
          <p className="sec-copy">Open a project for the details. Two of them include a simplified live demo you can run right here, and a link to the other one is attached.</p>
        </header>
        <div className="tabs" role="tablist" aria-label="Work">
          <button role="tab" id="tab-projects" aria-selected={tab === "projects"} aria-controls="pane-projects" className={tab === "projects" ? "on" : ""} onClick={() => setTab("projects")}>
            Projects <small>{projects.length} projects, 2 live demos</small>
          </button>
          <button role="tab" id="tab-media" aria-selected={tab === "media"} aria-controls="pane-media" className={tab === "media" ? "on" : ""} onClick={() => setTab("media")}>
            Photos &amp; media <small>{mediaCount ? `${mediaCount} ${mediaCount === 1 ? "item" : "items"}` : "Robots, research, teaching"}</small>
          </button>
        </div>
        <div role="tabpanel" id="pane-projects" aria-labelledby="tab-projects" hidden={tab !== "projects"}>
          <Projects theme={theme} />
        </div>
        <div role="tabpanel" id="pane-media" aria-labelledby="tab-media" hidden={tab !== "media"}>
          <MediaGallery />
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <header className="sec-head">
          <p className="kicker">Experience</p>
          <h2>On the field and in the classroom.</h2>
        </header>
        <div className="stats">
          {stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
        </div>
        <div className="exp-list">
          {experience.map((e) => (
            <article key={e.org} className="exp">
              <div className="exp-meta">
                <span>{e.dates}</span>
                <small>{e.place}</small>
              </div>
              <div>
                <h3>{e.role}</h3>
                <p className="org">{e.org}</p>
                <dl>
                  {e.items.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
                </dl>
              </div>
            </article>
          ))}
        </div>
        <div className="toolbox">
          <h3>Toolbox</h3>
          <dl>{skills.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
        </div>
      </div>
    </section>
  );
}

const terminalCommands = [
  { command: "resume", description: "get my resume link" },
  { command: "email", description: "get my email link" },
  { command: "github", description: "get my GitHub link" },
  { command: "linkedin", description: "get my LinkedIn link" },
  { command: "clear", description: "clear the terminal" },
];

function ContactTerminal({ open }) {
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [ready, setReady] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const timer = window.setTimeout(() => setReady(true), 650);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (open && ready) inputRef.current?.focus();
  }, [open, ready]);

  const runCommand = (rawCommand) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setHistory([]);
      return;
    }

    const commandKey = command.includes("github")
      ? "github"
      : command.includes("linkedin")
        ? "linkedin"
        : command.includes("resume")
          ? "resume"
          : command.includes("email") || command.includes("mail")
            ? "email"
            : command;
    const response = (() => {
      switch (commandKey) {
        case "--help":
        case "help":
          return terminalCommands.map(({ command: name, description }) => `  ${name.padEnd(9)} ${description}`);
        case "resume":
          if (!site.resume) return ["  resume    not available yet — email me and I’ll send it over."];
          window.open(site.resume, "_blank", "noopener,noreferrer");
          return [{ text: `  ${site.resume}`, href: site.resume }];
        case "email":
          window.open(`mailto:${site.email}`, "_blank", "noopener,noreferrer");
          return [{ text: `  mailto:${site.email}`, href: `mailto:${site.email}` }];
        case "github":
          window.open(site.github, "_blank", "noopener,noreferrer");
          return [{ text: `  ${site.github}`, href: site.github }];
        case "linkedin":
          window.open(site.linkedin, "_blank", "noopener,noreferrer");
          return [{ text: `  ${site.linkedin}`, href: site.linkedin }];
        default:
          return [`  command not found: ${command}`, "  try --help for a list of commands."];
      }
    })();

    setHistory((current) => [...current, { command, response }]);
    setInput("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runCommand(input);
  };

  return (
    <div className={`contact-terminal ${open ? "is-open" : ""}`} onClick={() => inputRef.current?.focus()}>
      <div className="terminal-bar">
        <span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>contact.sh</span>
        <span className="terminal-status">interactive</span>
      </div>
      <div className="terminal-screen" aria-live="polite">
        <div className="terminal-line terminal-muted">Last login: today · omkaar@portfolio</div>
        <div className="terminal-line">Hi! I’m Omkaar’s contact terminal.</div>
        <div className="terminal-line">Ask for a link or type <button type="button" className="terminal-command" onClick={() => { setInput("--help"); inputRef.current?.focus(); }}>--help</button> to see what’s available.</div>
        {ready && history.map(({ command, response }, index) => (
          <div className="terminal-entry" key={`${command}-${index}`}>
            <div className="terminal-line"><span className="terminal-prompt">omkaar@portfolio:~$</span> {command}</div>
            {response.map((line, responseIndex) => (
              <div className="terminal-line terminal-output" key={`${line.text || line}-${responseIndex}`}>
                {typeof line === "string" ? line : <a className="terminal-link" href={line.href} target={line.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">{line.text}</a>}
              </div>
            ))}
          </div>
        ))}
        {ready ? (
          <form className="terminal-form" onSubmit={handleSubmit}>
            <label className="terminal-prompt" htmlFor="contact-command">omkaar@portfolio:~$</label>
            <input
              ref={inputRef}
              id="contact-command"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label="Terminal command"
              autoComplete="off"
              spellCheck="false"
              autoFocus
            />
          </form>
        ) : <div className="terminal-line terminal-muted">initializing contact interface...</div>}
      </div>
    </div>
  );
}

function Contact() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <section id="contact" className="wrap contact-wrap">
      <button className="cta" type="button" aria-expanded={terminalOpen} aria-controls="contact-terminal" onClick={() => setTerminalOpen((open) => !open)}>
        <span>
          <small>Open to research, robotics contributions, and software development opportunities</small>
          <b>Let’s build something together.</b>
        </span>
        <i aria-hidden="true">{terminalOpen ? "↑" : "↓"}</i>
      </button>
      <div id="contact-terminal" className={`terminal-drawer ${terminalOpen ? "is-open" : ""}`}>
        <ContactTerminal open={terminalOpen} />
      </div>
    </section>
  );
}

export default function App() {
  const [theme, toggle] = useTheme();
  return (
    <div id="top">
      <Nav theme={theme} toggle={toggle} />
      <main>
        <Hero3D theme={theme} />
        <Work theme={theme} />
        <Experience />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap foot-in">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Built with React and three.js</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}