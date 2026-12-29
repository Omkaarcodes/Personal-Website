import { useEffect, useRef, useState } from "react";
import Hero3D from "./components/Hero3D";
import PathLab from "./components/PathLab";
import GasLab from "./components/GasLab";
import { site, projects, liveProjects, writeups, highSchool } from "./content";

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

function Nav({ theme, toggle, home }) {
  return (
    <header className="nav">
      <div className="nav-in">
        <a href={home ? "#top" : "/"} className="brand">Omkaar Sampigeadi</a>
        <span className="nav-mid">Hi There! 👋</span>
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

function ProjectLinks({ project }) {
  return (
    <div className="links">
      <a href={`/projects/${project.id}`}>Read the writeup →</a>
      {project.links.live && <a href={project.links.live}>Live site ↗</a>}
      {project.links.paper && <a href={project.links.paper}>Paper ↗</a>}
      {project.links.github && <a href={project.links.github}>Code ↗</a>}
    </div>
  );
}

function ProjectPreview({ preview, metrics, active }) {
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!query.matches);
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return (
    <div className="project-preview">
      <img src={active && playing ? preview.animation : preview.still} alt={preview.alt} width="1300" height="900" loading="lazy" />
      <div className="preview-footer">
        {metrics && (
          <dl className="project-metrics">
            {metrics.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        )}
        <button onClick={() => setPlaying((current) => !current)}>
          {playing ? "Stop preview" : "Play preview"}
        </button>
      </div>
    </div>
  );
}

function Showcase({ story, active }) {
  const video = useRef(null);
  useEffect(() => {
    if (!active) video.current?.pause();
  }, [active]);
  const [index, setIndex] = useState(0);
  const item = story.media[index];
  return (
    <figure className="showcase">
      {isVideo(item)
        ? <video ref={video} key={item.src} controls playsInline preload="metadata" src={item.src} aria-label={item.caption} />
        : <img src={item.src} alt={item.caption} loading="lazy" />}
      <figcaption>
        <span aria-live="polite">{index + 1} / {story.media.length} · {item.caption}</span>
        <button aria-label="Previous media" onClick={() => setIndex((index + story.media.length - 1) % story.media.length)}>←</button>
        <button aria-label="Next media" onClick={() => setIndex((index + 1) % story.media.length)}>→</button>
      </figcaption>
    </figure>
  );
}

const labs = { paths: PathLab, gas: GasLab };

function Simulation({ project, theme, pinned, active }) {
  const Lab = labs[project.demo];
  const dialog = useRef(null);
  const [expanded, setExpanded] = useState(false);

  if (!pinned) return <Lab theme={theme} />;
  return (
    <div className="simulation">
      <div className="simulation-preview" inert="">
        <Lab theme={theme} active={active && !expanded} />
      </div>
      <button className="try-demo" onClick={() => {
        setExpanded(true);
        dialog.current.showModal();
      }}>Try the simulation ↗</button>
      <dialog ref={dialog} aria-label={project.title} onClose={() => setExpanded(false)}>
        <header>
          <strong>{project.demoLabel}</strong>
          <button onClick={() => dialog.current.close()}>Close ×</button>
        </header>
        {expanded && <Lab theme={theme} />}
      </dialog>
    </div>
  );
}

function LiveProjectTracker() {
  const [expandedProjects, setExpandedProjects] = useState(() => new Set());
  const activeCount = liveProjects.filter((p) => p.status !== "Complete").length;

  const toggleProject = (projectId) => {
    setExpandedProjects((current) => {
      const next = new Set(current);
      if (next.has(projectId)) next.delete(projectId);
      else next.add(projectId);
      return next;
    });
  };

  return (
    <div className="tracker">
      <div className="tracker-meta">
        <span><i aria-hidden="true" />Updated December 2026</span>
        <span>{activeCount} active {activeCount === 1 ? "project" : "projects"}</span>
      </div>
      <div className="tracker-list">
        {liveProjects.map((project) => {
          const isExpanded = expandedProjects.has(project.id);
          const remainingItems = project.actionItems?.filter((item) => !item.done).length ?? 0;
          return (
            <article className={`tracker-card ${isExpanded ? "is-expanded" : ""}`} key={project.id}>
              <div className="tracker-card-head">
                <div>
                  <span className="tracker-status"><i aria-hidden="true" />{project.status}</span>
                  <h3>{project.title}</h3>
                </div>
                <button
                  className="tracker-toggle"
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`${project.id}-details`}
                  onClick={() => toggleProject(project.id)}
                >
                  {isExpanded ? "Minimize" : "Maximize"}
                  <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                </button>
              </div>
              <div className="tracker-preview">
                <span className="tracker-preview-graphic" aria-hidden="true"><i /><i /><i /></span>
                <span>{project.stack.slice(0, 2).join(" · ")}</span>
              </div>
              <p className="tracker-summary">{project.summary}</p>
              <div
                id={`${project.id}-details`}
                className={`tracker-details-reveal ${isExpanded ? "is-expanded" : ""}`}
                style={{ maxHeight: isExpanded ? "4000px" : "0px", opacity: isExpanded ? 1 : 0 }}
              >
                <dl className="tracker-details">
                  <div><dt>Right now</dt><dd>{project.current}</dd></div>
                  <div><dt>Next up</dt><dd>{project.next}</dd></div>
                </dl>
                <div className="chips">{project.stack.map((tool) => <span key={tool}>{tool}</span>)}</div>
                <div className="links">
                      {project.page && <a href={`/projects/${project.page}`}>Read the writeup →</a>}
                      {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">Repository ↗</a>}
                    </div>
                {project.actionItems && (
                  <section className="verification" aria-labelledby={`${project.id}-actions-title`}>
                    <div className="verification-head">
                      <div>
                        <span className="tracker-status"><i aria-hidden="true" />Project checklist</span>
                        <h4 id={`${project.id}-actions-title`}>Remaining action items</h4>
                      </div>
                      <span className="verification-count">{remainingItems} remaining</span>
                    </div>
                    <ul className="action-list">
                      {project.actionItems.map((item) => (
                        <li className={item.done ? "done" : ""} key={item.label}>
                          <span className="action-check" aria-hidden="true">{item.done ? "✓" : ""}</span>
                          <div className="action-body">
                            <span className="action-label">{item.label}</span>
                            {item.media && isExpanded && (isVideo(item.media)
                              ? <video className="action-media" src={item.media.src} poster={item.media.poster} controls muted loop playsInline preload="metadata" aria-label={item.media.alt} />
                              : <img className="action-media" src={item.media.src} alt={item.media.alt} loading="lazy" />)}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

const isVideo = (g) => g.type === "video" || /\.(mp4|webm|mov)$/i.test(g.src || "");

function ProjectMedia({ items }) {
  return (
    <div className="writeup-media">
      {items.map((m) => (
        <figure key={m.src}>
          {m.detail ? (
            <a className="detail-image" href={m.src} target="_blank" rel="noreferrer" aria-label={`Open full image in a new tab — ${m.caption}`}>
              <img src={m.src} alt={m.caption} loading="lazy" />
              <span>Full image ↗</span>
            </a>
          ) : isVideo(m)
            ? <video src={m.src} poster={m.poster} controls playsInline preload="metadata" aria-label={m.caption} />
            : <img src={m.src} alt={m.caption} loading="lazy" />}
          <figcaption>
            {m.detail ? <><h2>{m.heading}</h2><p>{m.detail}</p></> : m.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

// Very short landscape viewports need normal document flow to reach all controls.
const pinQuery = "(min-height: 480px)";

// Measure the sticky range once per scroll frame, using the same endpoints for index jumps.
function getWorkRange(root, panel) {
  return {
    start: window.scrollY + root.getBoundingClientRect().top + root.clientTop - parseFloat(getComputedStyle(panel).top),
    travel: Math.max(1, root.clientHeight - panel.offsetHeight),
  };
}

function Work({ theme }) {
  const section = useRef(null);
  const stage = useRef(null);
  const [fits, setFits] = useState(() => window.matchMedia(pinQuery).matches);
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [optIn, setOptIn] = useState(false);
  const pinned = fits && (!reduced || optIn);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const query = window.matchMedia(pinQuery);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setFits(query.matches);
    const syncMotion = () => {
      setReduced(motion.matches);
      setOptIn(false);
    };
    query.addEventListener("change", sync);
    motion.addEventListener("change", syncMotion);
    return () => {
      query.removeEventListener("change", sync);
      motion.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const root = section.current;
    const panel = stage.current;
    let frame;
    let settle;
    function update() {
      frame = null;
      const { start, travel } = getWorkRange(root, panel);
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / travel));
      root.style.setProperty("--progress", progress);
      const position = progress * (projects.length - 1);
      const nearest = Math.round(position);
      setCurrent(nearest);

      // Follow the scroll between slides, then finish on a readable project
      // even if a wheel or trackpad stops halfway through a transition.
      const index = Math.floor(position);
      const fraction = Math.max(0, Math.min(1, (position - index - 0.18) / 0.64));
      panel.style.setProperty("--slide", index + fraction);
      clearTimeout(settle);
      if (fraction > 0 && fraction < 1) {
        settle = setTimeout(() => panel.style.setProperty("--slide", nearest), 140);
      }
    }
    function schedule() {
      if (frame == null) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      clearTimeout(settle);
      cancelAnimationFrame(frame);
    };
  }, [pinned]);

  function jump(index) {
    const { start, travel } = getWorkRange(section.current, stage.current);
    window.scrollTo({ top: start + travel * index / (projects.length - 1), behavior: "instant" });
  }

  return (
    <section id="work" className={`section alt${pinned ? " pinned" : ""}`} ref={section}
      style={{ "--steps": projects.length - 1 }} aria-labelledby="work-title">
      <div className="work-stage wrap" ref={stage}>
        <header className="work-head">
          <h2 id="work-title">What I’ve built.</h2>
          {fits && reduced && (
            <button className="work-motion" onClick={() => setOptIn(!optIn)}>
              {optIn ? "Show list" : "Enable scroll animation"}
            </button>
          )}
          <a href="#media">Skip to archive ↓</a>
        </header>
        {pinned && (
          <nav className="work-index" aria-label="Selected projects">
            {projects.map((project, i) => (
              <button key={project.id} aria-label={project.title} aria-current={current === i ? "step" : undefined}
                onClick={() => jump(i)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="index-name">{project.shortTitle || project.demoLabel || project.title}</span>
              </button>
            ))}
          </nav>
        )}
        <div className="work-panels">
          {projects.map((project, i) => {
            const story = writeups.find((w) => w.slug === project.id);
            const active = !pinned || current === i;
            return (
              <article key={project.id} className="feature" inert={active ? undefined : ""}
                style={{ "--index": i }}>
                <div className="feature-copy">
                  <p className="kicker">{project.dates}</p>
                  <h3>{project.title}</h3>
                  <p>{project.blurb}</p>
                  <div className="chips">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <ProjectLinks project={project} />
                </div>
                <div className="feature-visual">
                  {story?.media.length > 0 && <Showcase story={story} active={active} />}
                  {project.preview && <ProjectPreview preview={project.preview} metrics={project.metrics} active={active} />}
                  {project.demo && <Simulation project={project} theme={theme} pinned={pinned} active={active} />}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LiveProjects() {
  return (
    <section id="live-projects" className="section alt">
      <div className="wrap">
        <header className="sec-head">
          <p className="kicker">In motion</p>
          <h2>What I’m building now.</h2>
          <p className="sec-copy">The projects I’ve been working on most recently.</p>
        </header>
        <LiveProjectTracker />
      </div>
    </section>
  );
}

function Media() {
  const stories = writeups.filter((story) => !projects.some((p) => p.id === story.slug));
  return (
    <section id="media" className="section">
      <div className="wrap">
        <header className="sec-head">
          <p className="kicker">Visual archive</p>
          <h2>From the workshop.</h2>
        </header>
        <div className="story-grid">
          {[...stories, ...highSchool].map((story) => (
            <a className="story-link" href={`/projects/${story.slug}`} key={story.slug}>
              <img src={story.cover} alt="" loading="lazy" />
              <span className="kicker">{highSchool.includes(story) ? "High school" : "Hardware"} · {story.media.length} items</span>
              <h3>{story.title} ↗</h3>
              <p>{story.summary}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const logDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function DevelopmentLog({ project }) {
  return (
    <section className="dev-log" aria-labelledby="log-title">
      <h2 id="log-title">Development log</h2>
      <ol>
        {project.log.map(({ date, commit, file, title, detail }) => {
          const source = file ? `blob/${commit}/${file}` : `commit/${commit}`;
          return (
            <li key={source}>
              <time dateTime={date}>{logDate.format(new Date(date))}</time>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
                <a href={`${project.links.github}/${source}`} target="_blank" rel="noreferrer"
                  aria-label={`View ${file || "commit"} for ${title} on GitHub`}>
                  {file ? file.split("/").pop() : commit.slice(0, 7)} ↗
                </a>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function DevelopmentTimeline({ milestones }) {
  return (
    <section className="dev-log" aria-labelledby="timeline-title">
      <h2 id="timeline-title">Development timeline</h2>
      <ol>
        {milestones.map(({ title, detail }, index) => (
          <li key={title}>
            <span className="kicker">Stage {String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ProjectJourney({ project, media }) {
  return (
    <div className="journey">
      <nav className="journey-index" aria-label="On this page">
        <span className="kicker">In this writeup</span>
        {project.sections.map(({ heading }, index) => (
          <a key={heading} href={`#chapter-${index + 1}`}>{heading}</a>
        ))}
        {media && <a href="#project-media">Photos and video</a>}
        {project.log?.length > 0 && <a href="#log-title">Development log</a>}
      </nav>
      <div className="journey-body">
        {project.sections.map(({ heading, paragraphs, file, source, sourceRevision }, index) => (
          <section className="project-note" key={heading} id={`chapter-${index + 1}`}>
            <h2>{heading}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {file && (
              <a className="journey-source" href={source || `${project.links.github}/blob/${sourceRevision || project.revision}/${file}`}
                target="_blank" rel="noreferrer">
                {file.split("/").pop()} ↗
              </a>
            )}
          </section>
        ))}
        {media && (
          <section id="project-media">
            <h2>Photos and video</h2>
            <ProjectMedia items={media} />
          </section>
        )}
        {project.log?.length > 0 && <DevelopmentLog project={project} />}
      </div>
    </div>
  );
}

// A page can come from a media writeup, a timeline project, or both (matching slug and id).
function ProjectPage({ slug }) {
  const story = [...writeups, ...highSchool].find((w) => w.slug === slug);
  const entry = projects.find((p) => p.id === slug);
  const title = entry?.title || story?.title;

  useEffect(() => {
    if (title) document.title = `${title} — ${site.name}`;
  }, [title]);

  return (
    <section className="section">
      <div className="wrap">
        <a className="back-link" href={entry ? "/#work" : "/#media"}>← Back to projects</a>
        {title ? (
          <article className="writeup">
            <span className="writeup-date">{entry?.dates || story?.dates}</span>
            <h1>{title}</h1>
            {!entry && story?.writeup.map((p) => <p key={p}>{p}</p>)}
            {entry && (
              <>
                <p className="journey-intro">{entry.introduction || entry.blurb}</p>
                {entry.outcome && <p className="project-outcome">{entry.outcome}</p>}
                <div className="chips">{entry.stack.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="links">
                  {entry.links.live && <a href={entry.links.live} target="_blank" rel="noreferrer">Live site ↗</a>}
                  {entry.links.github && <a href={entry.links.github} target="_blank" rel="noreferrer">Code ↗</a>}
                </div>
                <ProjectJourney project={entry} media={story?.media} />
              </>
            )}
            {!entry && story && <ProjectMedia items={story.media} />}
            {story?.milestones?.length > 0 && <DevelopmentTimeline milestones={story.milestones} />}
          </article>
        ) : <p>That project page doesn’t exist.</p>}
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
    <section id="contact" className="contact-wrap">
      <div className={`contact-widget ${terminalOpen ? "is-open" : ""}`}>
        <div className="mobile-contact" aria-label="Contact information">
          <b>Contact Omkaar</b>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          {site.resume && <a href={site.resume} target="_blank" rel="noreferrer">Resume ↗</a>}
        </div>
        {terminalOpen && (
          <div id="contact-terminal" className="contact-popover">
            <div className="contact-popover-head">
              <span>
                <b>About me / contact</b>
                <small>Ask for my links or resume</small>
              </span>
              <button type="button" onClick={() => setTerminalOpen(false)} aria-label="Close contact terminal">×</button>
            </div>
            <ContactTerminal open={terminalOpen} />
          </div>
        )}
        <button
          className="contact-launcher"
          type="button"
          aria-expanded={terminalOpen}
          aria-controls="contact-terminal"
          onClick={() => setTerminalOpen((open) => !open)}
        >
          <span className="contact-launcher-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="presentation">
              <path d="M5 5.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4.5 3v-3H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
              <path d="M7.5 10h9M7.5 13h5" />
            </svg>
          </span>
          <span>
            <b>{terminalOpen ? "Close contact" : "For More Information & Contact"}</b>
            <small>{terminalOpen ? "Return to the page" : "Get my links, resume, and info"}</small>
          </span>
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, toggle] = useTheme();
  // Project pages live at /projects/<slug>. Every other address shows the home page.
  const slug = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1];

  // The page renders after load, so jump to a section like /#media ourselves.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <div id="top">
      <Nav theme={theme} toggle={toggle} home={!slug} />
      <main>
        {slug ? <ProjectPage slug={slug} /> : (
          <>
            <Hero3D theme={theme} resumeUrl={site.resume} />
            <Work theme={theme} />
            <Media />
            <LiveProjects />
            <Contact />
          </>
        )}
      </main>
      <footer className="footer">
        <div className="wrap foot-in">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
