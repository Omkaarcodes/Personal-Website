import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Hero3D from "./components/Hero3D";
import PathLab from "./components/PathLab";
import GasLab from "./components/GasLab";
import { site, projects, processor, writeups } from "./content";

const leadProject = projects.find((project) => project.featured);
const leadStory = writeups.find((story) => story.slug === leadProject.id);
const selectedProjects = projects.filter((project) => project !== leadProject);
const Go2Report = lazy(() => import("./components/Go2Report"));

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

const sections = [
  ["live-projects", "Robot dog"],
  ["work", "Selected projects"],
  ["media", "Other projects"],
  ["outreach", "Outreach"],
  ["contact", "Contact"],
];

function Nav({ theme, toggle, home }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  return (
    <header className="nav" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current.focus();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="nav-in">
        <a href={home ? "#top" : "/"} className="brand" onClick={() => setOpen(false)}>Omkaar Sampigeadi</a>
        <button className="nav-toggle" ref={menuButton} aria-expanded={open} aria-controls="sections"
          onClick={() => setOpen(!open)}>{open ? "Close ×" : "Menu +"}</button>
        <nav className={open ? "nav-mid is-open" : "nav-mid"} id="sections" aria-label="Sections">
          {sections.map(([id, label]) => (
            <a key={id} href={`${home ? "" : "/"}#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="nav-links">
          <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <span className="vr" aria-hidden="true" />
          <button className="icon-btn" onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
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

function Showcase({ story }) {
  const gallery = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) entry.target.querySelector("video")?.pause();
    });
    observer.observe(gallery.current);
    return () => observer.disconnect();
  }, []);
  const [index, setIndex] = useState(0);
  const item = story.media[index];
  return (
    <figure className="showcase" ref={gallery}>
      {isVideo(item)
        ? <video key={item.src} controls playsInline poster={item.poster} preload={item.poster ? "none" : "metadata"} src={item.src} aria-label={item.caption} />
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

function CurrentWork() {
  return (
    <section id="live-projects" className="section current-work" aria-labelledby="now-title">
      <div className="wrap">
        <div className="current-layout">
          <header>
            <p className="kicker eyebrow">Current focus · {leadProject.category}</p>
            <h2 id="now-title">{leadProject.title}</h2>
          </header>
          <Showcase story={leadStory} />
          <div>
            <p>{leadProject.blurb}</p>
            <ProjectLinks project={leadProject} />
          </div>
        </div>
        <ProcessorProject project={processor} />
      </div>
    </section>
  );
}

function ProcessorProject({ project }) {
  const done = project.actionItems.filter((item) => item.done).length;
  return (
    <article className="processor">
      <div className="processor-layout">
        <div>
          <p className="kicker eyebrow">Microarchitecture</p>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <p>{project.current}</p>
          <div className="links">
            <a href={project.repo} target="_blank" rel="noreferrer">View code ↗</a>
          </div>
        </div>
        <figure className="instruction">
          <figcaption><span>Example instruction</span><code>add x3, x1, x2</code></figcaption>
          <svg viewBox="0 0 420 150" role="img" aria-label="The processor adds the values in registers x1 and x2, then writes the sum to register x3.">
            <g fill="none" stroke="var(--accent)" strokeWidth="2">
              <path d="M98 37h39l15 15h29M98 113h39l15-15h29M239 75h75" />
              <path d="m306 68 8 7-8 7" />
            </g>
            <g fill="var(--surface)" stroke="currentColor" strokeWidth="1.5">
              <rect x="22" y="16" width="76" height="42" rx="3" />
              <rect x="22" y="92" width="76" height="42" rx="3" />
              <rect x="316" y="54" width="82" height="42" rx="3" />
              <path d="M181 24l58 24v54l-58 24V92l12-17-12-17Z" />
            </g>
            <g fill="currentColor" textAnchor="middle" fontSize="17">
              <text x="60" y="43">x1</text><text x="60" y="119">x2</text>
              <text x="215" y="82" fontSize="24">+</text><text x="357" y="81">x3</text>
            </g>
          </svg>
          <p>Add the values in x1 and x2, then store the sum in x3.</p>
        </figure>
      </div>
      <details className="verification">
        <summary>Verification checklist <span>{done} of {project.actionItems.length} complete</span></summary>
        <ul>
          {project.actionItems.map(({ label, done }) => (
            <li key={label}>
              <span aria-label={done ? "Complete" : "Pending"} role="img">{done ? "✓" : "○"}</span>
              {label}
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}

const isVideo = (g) => g.type === "video" || /\.(mp4|webm|mov)$/i.test(g.src || "");

function ProjectMedia({ items }) {
  return (
    <div className="writeup-media">
      {items.map((m) => (
        <figure key={m.src}>
          {m.fullSize ? (
            <a className="detail-image" href={m.src} target="_blank" rel="noreferrer" aria-label={`Open full image in a new tab — ${m.caption}`}>
              <img src={m.src} alt={m.caption} loading="lazy" />
              <span>Full image ↗</span>
            </a>
          ) : isVideo(m)
            ? <video src={m.src} poster={m.poster} controls playsInline preload="metadata" aria-label={m.caption} />
            : <img src={m.src} alt={m.caption} loading="lazy" />}
          <figcaption>{m.caption}</figcaption>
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
      const position = progress * (selectedProjects.length - 1);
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
    window.scrollTo({ top: start + travel * index / (selectedProjects.length - 1), behavior: "instant" });
  }

  return (
    <section id="work" className={`section alt${pinned ? " pinned" : ""}`} ref={section}
      style={{ "--steps": selectedProjects.length - 1 }} aria-labelledby="work-title">
      <div className="work-stage wrap" ref={stage}>
        <header className="work-head">
          <h2 id="work-title">Selected projects.</h2>
          {fits && reduced && (
            <button className="work-motion" onClick={() => setOptIn(!optIn)}>
              {optIn ? "Show list" : "Enable scroll animation"}
            </button>
          )}
          <a href="#media">Other projects ↓</a>
        </header>
        {pinned && (
          <nav className="work-index" aria-label="Selected projects">
            {selectedProjects.map((project, i) => (
              <button key={project.id} aria-label={project.title} aria-current={current === i ? "step" : undefined}
                onClick={() => jump(i)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="index-name">{project.shortTitle || project.demoLabel || project.title}</span>
              </button>
            ))}
          </nav>
        )}
        <div className="work-panels">
          {selectedProjects.map((project, i) => {
            const active = !pinned || current === i;
            return (
              <article key={project.id} className="feature" inert={active ? undefined : ""}
                style={{ "--index": i }}>
                <div className="feature-copy">
                  <p className="kicker eyebrow">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.blurb}</p>
                  <div className="chips">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <ProjectLinks project={project} />
                </div>
                <div className="feature-visual">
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

const outreach = writeups.find((story) => story.slug === "outreach");
const otherProjects = writeups.filter((story) => story !== outreach && !projects.some((p) => p.id === story.slug));

function OtherProjects() {
  return (
    <section id="media" className="section" aria-labelledby="other-title">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="other-title">Other projects.</h2>
        </header>
        <div className="story-grid">
          {otherProjects.map((story) => (
            <a className="story-link" href={`/projects/${story.slug}`} key={story.slug}>
              <img src={story.cover} alt="" loading="lazy" />
              <span className="kicker">{story.category}</span>
              <h3>{story.cardTitle || story.title} →</h3>
              <p>{story.summary}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Outreach() {
  return (
    <section id="outreach" className="section alt" aria-labelledby="outreach-title">
      <div className="wrap outreach-layout">
        <div>
          <p className="kicker eyebrow">{outreach.title}</p>
          <h2 id="outreach-title">{outreach.headline}</h2>
          <p>{outreach.summary}</p>
          <div className="links">
            <a href={`/projects/${outreach.slug}`}>Read about the workshops →</a>
          </div>
        </div>
        <figure>
          <img src={outreach.cover} alt="Children using handheld controllers beside a robot soccer field." loading="lazy" />
          <figcaption>{outreach.media[0].caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

const logDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function DevelopmentLog({ project }) {
  return (
    <section className="dev-log" aria-labelledby="log-title">
      <h2 id="log-title">Development log</h2>
      {project.logNote && <p>{project.logNote}</p>}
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

function ProjectJourney({ project, media, figures }) {
  // A heading starts a new stage. Keep the original block numbers for shared links.
  const stages = [];
  project.sections.forEach((block, index) => {
    const id = `chapter-${index + 1}`;
    if (block.heading) stages.push({ id, heading: block.heading, blocks: [] });
    stages.at(-1).blocks.push({ ...block, id });
  });

  return (
    <div className="journey">
      <nav className="journey-index" aria-label="On this page">
        <span className="kicker">In this writeup</span>
        {stages.map(({ heading, id }) => (
          <a key={id} href={`#${id}`}>{heading}</a>
        ))}
        {media && <a href="#project-media">Photos and video</a>}
        {project.log?.length > 0 && <a href="#log-title">Development log</a>}
      </nav>
      <div className="journey-body">
        {stages.map(({ heading, id, blocks }) => (
          <section className="project-note" key={id} id={id}>
            <h2>{heading}</h2>
            {blocks.map(({ id: blockId, paragraphs, file, source, sourceRevision, figure }) => (
              <div key={blockId} id={blockId === id ? undefined : blockId}>
                {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {figures?.[figure]}
                {file && (
                  <a className="journey-source" href={source || `${project.links.github}/blob/${sourceRevision || project.revision}/${file}`}
                    target="_blank" rel="noreferrer">
                    {file.split("/").pop()} ↗
                  </a>
                )}
              </div>
            ))}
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
  const story = writeups.find((w) => w.slug === slug);
  const entry = projects.find((p) => p.id === slug);
  const title = entry?.title || story?.title;
  const backSection = entry?.featured ? "live-projects" : entry ? "work" : story === outreach ? "outreach" : "media";
  const backLabel = sections.find(([id]) => id === backSection)[1];

  useEffect(() => {
    if (title) document.title = `${title} — ${site.name}`;
  }, [title]);

  return (
    <section className="section">
      <div className="wrap">
        <a className="back-link" href={`/#${backSection}`}>
          ← Back to {backLabel.toLowerCase()}
        </a>
        {slug === "robot-dog" ? (
          <Suspense fallback={<p role="status">Loading the robot dog writeup…</p>}>
            <Go2Report project={entry} media={story.media}>
              {(figures) => <ProjectJourney project={entry} figures={figures} />}
            </Go2Report>
          </Suspense>
        ) : title ? (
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
      <div className="terminal-screen" aria-live="polite" ref={(el) => { if (el) el.scrollTop = el.scrollHeight; }}>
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
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-row">
          <h2 id="contact-title">Get in touch.</h2>
          <div className="links">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={site.resume} target="_blank" rel="noreferrer">Resume ↗</a>
          </div>
          <button className="terminal-toggle" type="button" aria-expanded={terminalOpen}
            aria-controls="contact-terminal" onClick={() => setTerminalOpen(!terminalOpen)}>
            {terminalOpen ? "Close terminal ×" : ">_ Open terminal"}
          </button>
        </div>
        <div id="contact-terminal" hidden={!terminalOpen}>
          {terminalOpen && <ContactTerminal open={terminalOpen} />}
        </div>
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
            <CurrentWork />
            <Work theme={theme} />
            <OtherProjects />
            <Outreach />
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
